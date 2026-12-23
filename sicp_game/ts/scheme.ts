// A small lexical Scheme for the academy. No host-language evaluation or interop.
type Value = number | string | boolean | symbol | null | Pair | Closure | Thunk | Primitive | Value[];
type Primitive = (...args: Value[]) => Value;
class Pair {
  constructor(
    public car: Value,
    public cdr: Value,
  ) {}
}
class Env extends Map<symbol, Value> {
  constructor(readonly outer?: Env) {
    super();
  }
  find(name: symbol): Env {
    for (let e: Env | undefined = this; e; e = e.outer) if (e.has(name)) return e;
    throw Error("Unbound name: " + name.description);
  }
}
class Closure {
  constructor(
    readonly params: Value,
    readonly body: Value[],
    readonly env: Env,
  ) {}
}
class Thunk {
  done = false;
  value: Value = null;
  constructor(
    readonly expr: Value,
    readonly env: Env,
    readonly memo: boolean,
  ) {}
}
function check(ok: unknown, message: string): asserts ok {
  if (!ok) throw Error(message);
}
const pair = (x: Value) => {
  check(x instanceof Pair, "Expected a pair");
  return x;
};
const sym = (x: Value) => {
  check(typeof x === "symbol", "Expected a name");
  return x;
};
const num = (x: Value) => {
  check(typeof x === "number", "Expected a number");
  return x;
};
const list = (...a: Value[]) => a.reduceRight<Value>((d, c) => new Pair(c, d), null);
function unpack(x: Value): Value[] {
  const result: Value[] = [];
  while (x !== null) {
    check(result.length < 20000, "Cyclic or long list");
    result.push(pair(x).car);
    x = pair(x).cdr;
  }
  return result;
}
function show(x: Value, limit = 4096): string {
  const seen = new Set<Value>();
  function print(v: Value): string {
    if (--limit < 0) return "...";
    if (v instanceof Pair || Array.isArray(v)) {
      if (seen.has(v)) return "#cycle";
      seen.add(v);
      const parts: string[] = [];
      let result: string;
      if (Array.isArray(v)) {
        for (const i of v) {
          parts.push(print(i));
          if (limit < 0) break;
        }
        result = "#(" + parts.join(" ") + ")";
      } else {
        let p: Value = v;
        while (p instanceof Pair && limit >= 0) {
          parts.push(print(p.car));
          p = p.cdr;
        }
        result = "(" + parts.join(" ") + (p === null ? "" : " . " + print(p)) + ")";
      }
      seen.delete(v);
      return result;
    }
    if (v instanceof Closure || typeof v === "function") return "#procedure";
    if (v instanceof Thunk) return "#delay";
    if (typeof v === "symbol") return v.description!;
    if (typeof v === "string") return JSON.stringify(v.slice(0, 4096));
    return v === null ? "()" : v === true ? "#t" : v === false ? "#f" : String(v);
  }
  return print(x).slice(0, 8192);
}
const S = Symbol.for;
function schemeTokens(source: string) {
  return source.match(/;[^\n]*|"(?:\\.|[^"\\])*"|,@|[()`',]|[^\s()`',;"]+|"/g) ?? [];
}

// A saved lesson may still contain the compact version of the example.
// Ignore only spacing between tokens, not strings, comments or symbol boundaries.
export function sameSchemeSource(a: string, b: string) {
  const left = schemeTokens(a), right = schemeTokens(b);
  return left.length === right.length && left.every((token, i) => token === right[i]);
}
function parse(source: string): Value[] {
  const tokens = schemeTokens(source).filter((t) => !t.startsWith(";"));
  let i = 0;
  function read(): Value {
    const t = tokens[i++];
    check(t && t !== ")" && t !== '"', "Unexpected token or end of input");
    if (t === "`") return list(S("quasiquote"), read());
    if (t === ",") return list(S("unquote"), read());
    if (t === ",@") return list(S("unquote-splicing"), read());
    if (t === "'") return list(S("quote"), read());
    if (t === "(") {
      const a: Value[] = [];
      while (tokens[i] !== ")" && tokens[i] !== ".") a.push(read());
      const tail = tokens[i] === "." ? (i++, read()) : null;
      check(tokens[i++] === ")", "Expected )");
      return a.reduceRight<Value>((d, c) => new Pair(c, d), tail);
    }
    if (t.startsWith('"')) return JSON.parse(t);
    if (t === "#t" || t === "#f") return t === "#t";
    return Number.isFinite(Number(t)) ? Number(t) : S(t);
  }
  const program: Value[] = [];
  while (i < tokens.length) program.push(read());
  return program;
}
export interface Result {
  value: string;
  output: string;
  frames: string[];
  steps: number;
  error?: string;
}
export function run(source: string, normal = false, limit = 100000): Result {
  const global = new Env();
  let steps = 0,
    output = "";
  const frames: string[] = [];
  function force(v: Value): Value {
    if (!(v instanceof Thunk)) return v;
    if (!v.done) {
      v.value = evaluate(v.expr, v.env);
      v.done = v.memo;
    }
    return v.value;
  }
  function bind(f: Closure, args: Value[]): Env {
    const env = new Env(f.env);
    let p = f.params,
      i = 0;
    while (p instanceof Pair) {
      check(i < args.length, "Missing argument");
      env.set(sym(p.car), args[i++]);
      p = p.cdr;
    }
    if (p !== null) env.set(sym(p), list(...args.slice(i)));
    else check(i === args.length, "Too many arguments");
    return env;
  }
  function sequence(body: Value[], env: Env) {
    check(body.length, "Missing expression");
    for (let i = 0; i < body.length - 1; i++) evaluate(body[i], env);
    return body[body.length - 1];
  }
  function apply(f: Value, ...args: Value[]): Value {
    if (typeof f === "function") return f(...args);
    check(f instanceof Closure, "Expected a procedure");
    const e = bind(f, args);
    return evaluate(sequence(f.body, e), e);
  }
  function evaluate(expr: Value, env: Env): Value {
    // Tail calls replace the current expression and environment.
    while (true) {
      check(++steps <= limit, "Step limit");
      if (frames.length < 300) {
        const bindings =
          env === global
            ? ""
            : Array.from(env)
                .slice(0, 5)
                .map(([k, v]) => k.description + "=" + show(v, 8))
                .join("  ");
        frames.push(show(expr, 18).slice(0, 200) + (bindings ? "   |  " + bindings.slice(0, 120) : ""));
      }
      if (typeof expr === "symbol") {
        const v = env.find(expr).get(expr)!;
        return v instanceof Thunk && !v.memo ? force(v) : v;
      }
      if (!(expr instanceof Pair)) return expr;
      const [op, ...a] = unpack(expr);
      const ev = (x: Value): Value => evaluate(x, env);
      const name = typeof op === "symbol" ? op.description : "";
      switch (name) {
        case "quote":
          check(a.length === 1, "Expected one quoted value");
          return a[0];
        case "quasiquote": {
          function expand(v: Value, level = 1): Value {
            if (!(v instanceof Pair)) return v;
            const parts = unpack(v);
            if (parts[0] === S("unquote") && level === 1) return ev(parts[1]);
            const depth = level + (parts[0] === S("quasiquote") ? 1 : parts[0] === S("unquote") ? -1 : 0);
            const values: Value[] = [];
            for (const item of parts) {
              if (item instanceof Pair && item.car === S("unquote-splicing") && depth === 1)
                values.push(...unpack(ev(pair(item.cdr).car)));
              else values.push(expand(item, depth));
            }
            return list(...values);
          }
          return expand(a[0]);
        }
        case "if":
          expr = ev(a[0]) !== false ? a[1] : (a[2] ?? null);
          continue;
        case "begin":
          expr = sequence(a, env);
          continue;
        case "lambda":
          return new Closure(a[0], a.slice(1), env);
        case "define": {
          const key = a[0];
          if (key instanceof Pair) env.set(sym(key.car), new Closure(key.cdr, a.slice(1), env));
          else env.set(sym(key), ev(a[1]));
          return S("ok");
        }
        case "set!": {
          const k = sym(a[0]);
          env.find(k).set(k, ev(a[1]));
          return S("ok");
        }
        case "delay":
          return new Thunk(a[0], env, true);
        case "cons-stream":
          return new Pair(ev(a[0]), new Thunk(a[1], env, true));
        case "and":
        case "or": {
          const and = name === "and";
          if (!a.length) return and;
          for (const x of a.slice(0, -1)) {
            const v = ev(x);
            if ((v === false) === and) return v;
          }
          expr = a[a.length - 1];
          continue;
        }
        case "cond": {
          const clause = a.map(unpack).find((c) => c[0] === S("else") || ev(c[0]) !== false);
          if (!clause) return false;
          expr = sequence(clause.slice(1), env);
          continue;
        }
        case "let":
        case "let*":
        case "letrec": {
          const tag = typeof a[0] === "symbol" ? (a.shift() as symbol) : null;
          const bindings = unpack(a[0]).map(unpack);
          const scope = new Env(env);
          if (tag) {
            const fn = new Closure(list(...bindings.map((b) => b[0])), a.slice(1), scope);
            scope.set(tag, fn);
            env = bind(
              fn,
              bindings.map((b) => ev(b[1])),
            );
          } else {
            for (const [key, val] of bindings)
              scope.set(sym(key), evaluate(val, name === "let" ? env : scope));
            env = scope;
          }
          expr = sequence(a.slice(1), env);
          continue;
        }
      }
      const f = ev(op);
      const args = normal && f instanceof Closure ? a.map((x) => new Thunk(x, env, false)) : a.map(ev);
      if (!(f instanceof Closure)) return apply(f, ...args);
      env = bind(f, args);
      expr = sequence(f.body, env);
    }
  }
  const vector = (x: Value) => {
    check(Array.isArray(x), "Expected vector");
    return x;
  };
  const index = (x: Value) => {
    check(Number.isInteger(x) && num(x) >= 0 && num(x) < 100000, "Invalid index");
    return num(x);
  };
  const write = (s: string) => {
    check(output.length + s.length < 32768, "Output limit");
    output += s;
    return null;
  };
  const map: Primitive = (f, ...seqs) => {
    const arrays = seqs.map(unpack);
    check(
      arrays.length > 0 && arrays.every((a) => a.length === arrays[0].length),
      "Expected equal length lists",
    );
    return list(...arrays[0].map((_, i) => apply(f, ...arrays.map((a) => a[i]))));
  };
  const primitives: Record<string, Primitive> = {
    "+": (...xs) => xs.map(num).reduce((a, b) => a + b, 0),
    "*": (...xs) => xs.map(num).reduce((a, b) => a * b, 1),
    "-": (x, ...xs) => (xs.length ? xs.map(num).reduce((a, b) => a - b, num(x)) : -num(x)),
    "/": (x, ...xs) =>
      (xs.length ? xs : [x]).map(num).reduce(
        (a, b) => {
          check(b !== 0, "Division by zero");
          return a / b;
        },
        xs.length ? num(x) : 1,
      ),
    abs: (x) => Math.abs(num(x)),
    sqrt: (x) => Math.sqrt(num(x)),
    expt: (x, y) => num(x) ** num(y),
    remainder: (x, y) => num(x) % num(y),
    modulo: (x, y) => ((num(x) % num(y)) + num(y)) % num(y),
    quotient: (x, y) => Math.trunc(num(x) / num(y)),
    "even?": (x) => num(x) % 2 === 0,
    "odd?": (x) => num(x) % 2 !== 0,
    assoc: (key, x) => unpack(x).find((item) => pair(item).car === key) ?? false,
    memq: (key, x) => {
      let remaining = 20000;
      while (x !== null) {
        check(remaining-- > 0, "Cyclic or long list");
        if (pair(x).car === key) return x;
        x = pair(x).cdr;
      }
      return false;
    },
    "symbol->string": (x) => sym(x).description!,
    "number->string": (x) => String(num(x)),
    "string->symbol": (x) => S(String(x)),
    "string-append": (...xs) => {
      const v = xs.join("");
      check(v.length <= 200000, "String limit");
      return v;
    },
    not: (x) => x === false,
    "eq?": (x, y) => x === y,
    "eqv?": (x, y) => x === y,
    "equal?": (x, y) => x === y || (x instanceof Pair && y instanceof Pair && show(x) === show(y)),
    "number?": (x) => typeof x === "number",
    "symbol?": (x) => typeof x === "symbol",
    "string?": (x) => typeof x === "string",
    "procedure?": (x) => typeof x === "function" || x instanceof Closure,
    "pair?": (x) => x instanceof Pair,
    "null?": (x) => x === null,
    list,
    cons: (a, b) => new Pair(a, b),
    "set-car!": (x, y) => {
      pair(x).car = y;
      return null;
    },
    "set-cdr!": (x, y) => {
      pair(x).cdr = y;
      return null;
    },
    length: (x) => unpack(x).length,
    append: (...xs) =>
      xs.reduceRight<Value>((tail, x) => unpack(x).reduceRight<Value>((d, c) => new Pair(c, d), tail), null),
    reverse: (x) => list(...unpack(x).reverse()),
    "list-ref": (x, n) => {
      const items = unpack(x);
      check(index(n) < items.length, "List bounds");
      return items[index(n)];
    },
    map,
    "for-each": map,
    filter: (f, x) => list(...unpack(x).filter((v) => apply(f, v) !== false)),
    apply: (f, ...args) => {
      check(args.length > 0, "Expected argument list");
      const rest = unpack(args.pop()!);
      return apply(f, ...args, ...rest);
    },
    force: force,
    "stream-car": (x) => pair(x).car,
    "stream-cdr": (x) => force(pair(x).cdr),
    "stream-null?": (x) => x === null,
    vector: (...xs) => xs,
    "make-vector": (n, v = false) => Array<Value>(index(n)).fill(v),
    "vector-ref": (v, i) => {
      check(index(i) < vector(v).length, "Vector bounds");
      return vector(v)[index(i)];
    },
    "vector-length": (v) => vector(v).length,
    "vector-set!": (v, i, x) => {
      check(index(i) < vector(v).length, "Vector bounds");
      vector(v)[index(i)] = x;
      return null;
    },
    display: (v) => write(typeof v === "string" ? v : show(v)),
    newline: () => write("\n"),
    error: (...xs) => {
      throw Error(xs.map((x) => show(x)).join(" "));
    },
  };
  for (const k of ["sin", "cos", "log", "exp", "floor", "round", "atan", "tan", "min", "max"] as const)
    primitives[k] = (...xs) => (Math[k] as (...a: number[]) => number)(...xs.map(num));
  for (const k of ["=", "<", ">", "<=", ">="])
    primitives[k] = (...xs) =>
      xs.map(num).every((b, i, a) => {
        const v = a[i - 1];
        return (
          !i || (k === "=" ? v === b : k === "<" ? v < b : k === ">" ? v > b : k === "<=" ? v <= b : v >= b)
        );
      });
  for (let n = 2; n < 32; n++) {
    const path = n.toString(2).slice(1).replace(/1/g, "a").replace(/0/g, "d");
    primitives["c" + path + "r"] = (x) =>
      path.split("").reduceRight<Value>((p, k) => (k === "a" ? pair(p).car : pair(p).cdr), x);
  }
  for (const [k, v] of Object.entries(primitives)) global.set(S(k), v);
  global.set(S("nil"), null);
  global.set(S("the-empty-stream"), null);
  global.set(S("true"), true);
  global.set(S("false"), false);
  try {
    check(source.length <= 200000, "Source limit");
    const program = parse(source);
    const value = show(evaluate(sequence(program, global), global));
    return { value, output, frames, steps };
  } catch (error) {
    return { error: (error as Error).message, value: "", output, frames, steps };
  }
}
