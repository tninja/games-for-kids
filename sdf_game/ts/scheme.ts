// Extended lexical Scheme interpreter with explicit continuations (call/cc),
// MIT/GNU curried define sugar, hash tables, procedure metadata, regex, and trace capture.

export type Value =
  | number
  | string
  | boolean
  | symbol
  | null
  | Pair
  | Closure
  | Continuation
  | Thunk
  | HashTable
  | Primitive
  | Value[];

export type Primitive = (...args: Value[]) => Value;

export class Pair {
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
    for (let e: Env | undefined = this; e; e = e.outer) {
      if (e.has(name)) return e;
    }
    throw Error("Unbound name: " + name.description);
  }
}

class Closure {
  constructor(
    readonly params: Value,
    readonly body: Value[],
    readonly env: Env,
    readonly label = "",
  ) {}
}

class Continuation {
  constructor(readonly kont: Kont | null) {}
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

class HashTable {
  readonly entries = new Map<string, [Value, Value]>();
  readonly refMap = new Map<Value, Value>();
  constructor(readonly mode: "eq" | "equal") {}
  get(key: Value, fallback: Value = false): Value {
    if (this.mode === "eq") return this.refMap.has(key) ? this.refMap.get(key)! : fallback;
    const k = show(key);
    return this.entries.has(k) ? this.entries.get(k)![1] : fallback;
  }
  has(key: Value): boolean {
    if (this.mode === "eq") return this.refMap.has(key);
    return this.entries.has(show(key));
  }
  put(key: Value, val: Value): void {
    if (this.mode === "eq") this.refMap.set(key, val);
    else this.entries.set(show(key), [key, val]);
  }
  remove(key: Value): void {
    if (this.mode === "eq") this.refMap.delete(key);
    else this.entries.delete(show(key));
  }
  toAlist(): Value {
    const pairs: Value[] = [];
    if (this.mode === "eq") {
      for (const [k, v] of this.refMap.entries()) pairs.push(new Pair(k, v));
    } else {
      for (const [, [k, v]] of this.entries.entries()) pairs.push(new Pair(k, v));
    }
    return list(...pairs);
  }
  keys(): Value {
    const ks: Value[] = [];
    if (this.mode === "eq") {
      for (const k of this.refMap.keys()) ks.push(k);
    } else {
      for (const [, [k]] of this.entries.entries()) ks.push(k);
    }
    return list(...ks);
  }
}

type Kont =
  | { tag: "if"; consequent: Value; alternate: Value; env: Env; next: Kont | null }
  | { tag: "begin"; rest: Value[]; env: Env; next: Kont | null }
  | { tag: "define"; name: symbol; env: Env; next: Kont | null }
  | { tag: "set"; name: symbol; env: Env; next: Kont | null }
  | { tag: "and"; rest: Value[]; env: Env; next: Kont | null }
  | { tag: "or"; rest: Value[]; env: Env; next: Kont | null }
  | { tag: "cond"; clauses: Value[][]; env: Env; next: Kont | null }
  | { tag: "cond-arrow"; procExpr: Value; env: Env; next: Kont | null }
  | { tag: "case"; clauses: Value[][]; env: Env; next: Kont | null }
  | { tag: "let-vals"; names: symbol[]; vals: Value[]; done: Value[]; body: Value[]; env: Env; scope: Env; sequential: boolean; next: Kont | null }
  | { tag: "app-op"; args: Value[]; env: Env; next: Kont | null }
  | { tag: "app-args"; fn: Value; done: Value[]; rest: Value[]; env: Env; next: Kont | null }
  | { tag: "qq-list"; prefix: Value[]; rest: Value[]; level: number; env: Env; next: Kont | null }
  | { tag: "qq-splice"; prefix: Value[]; rest: Value[]; level: number; env: Env; next: Kont | null }
  | { tag: "map-step"; fn: Value; cols: Value[][]; index: number; acc: Value[]; isForEach: boolean; next: Kont | null }
  | { tag: "filter-step"; fn: Value; items: Value[]; index: number; acc: Value[]; next: Kont | null }
  | { tag: "fold-step"; fn: Value; items: Value[]; index: number; next: Kont | null }
  | { tag: "any-step"; fn: Value; items: Value[]; index: number; every: boolean; next: Kont | null }
  | { tag: "find-step"; fn: Value; items: Value[]; index: number; next: Kont | null }
  | { tag: "force-memo"; thunk: Thunk; next: Kont | null };

const S = Symbol.for;

function check(ok: unknown, message: string): asserts ok {
  if (!ok) throw Error(message);
}

const pair = (x: Value): Pair => {
  check(x instanceof Pair, "Expected a pair");
  return x;
};

const sym = (x: Value): symbol => {
  check(typeof x === "symbol", "Expected a symbol");
  return x;
};

const num = (x: Value): number => {
  check(typeof x === "number", "Expected a number");
  return x;
};

const str = (x: Value): string => {
  check(typeof x === "string", "Expected a string");
  return x;
};

const vec = (x: Value): Value[] => {
  check(Array.isArray(x), "Expected a vector");
  return x;
};

const table = (x: Value): HashTable => {
  check(x instanceof HashTable, "Expected a hash table");
  return x;
};

const list = (...items: Value[]): Value => items.reduceRight<Value>((d, c) => new Pair(c, d), null);

function unpack(x: Value): Value[] {
  const result: Value[] = [];
  while (x !== null) {
    check(result.length < 25000, "Cyclic or overly long list");
    result.push(pair(x).car);
    x = pair(x).cdr;
  }
  return result;
}

function isList(x: Value): boolean {
  let limit = 25000;
  while (x instanceof Pair && limit-- > 0) x = x.cdr;
  return x === null;
}

export function show(x: Value, limit = 4096): string {
  const seen = new Set<Value>();
  function print(v: Value): string {
    if (--limit < 0) return "...";
    if (v instanceof Pair || Array.isArray(v)) {
      if (seen.has(v)) return "#cycle";
      seen.add(v);
      const parts: string[] = [];
      let result: string;
      if (Array.isArray(v)) {
        for (const item of v) {
          parts.push(print(item));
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
    if (v instanceof Closure) return v.label ? "#procedure:" + v.label : "#procedure";
    if (typeof v === "function") return "#primitive";
    if (v instanceof Continuation) return "#continuation";
    if (v instanceof Thunk) return "#promise";
    if (v instanceof HashTable) return "#hash-table";
    if (typeof v === "symbol") return v.description!;
    if (typeof v === "string") return JSON.stringify(v.slice(0, 4096));
    if (v === null) return "()";
    if (v === true) return "#t";
    if (v === false) return "#f";
    return Object.is(v, -0) ? "0" : String(v);
  }
  return print(x).slice(0, 8192);
}

function equalVal(a: Value, b: Value, depth = 0): boolean {
  if (a === b) return true;
  if (depth > 80) return false;
  if (a instanceof Pair && b instanceof Pair) {
    return equalVal(a.car, b.car, depth + 1) && equalVal(a.cdr, b.cdr, depth + 1);
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((v, i) => equalVal(v, b[i], depth + 1));
  }
  return false;
}

function parse(source: string): Value[] {
  const tokenRe = /;[^\n]*|"(?:\\.|[^"\\])*"|#\(|,@|[()`',]|[^\s()`',;"]+|"/g;
  const tokens = source.match(tokenRe)?.filter((t) => !t.startsWith(";")) ?? [];
  let i = 0;

  function read(): Value {
    const tok = tokens[i++];
    check(tok !== undefined && tok !== ")" && tok !== '"', "Unexpected token or end of input");
    if (tok === "'") return list(S("quote"), read());
    if (tok === "`") return list(S("quasiquote"), read());
    if (tok === ",") return list(S("unquote"), read());
    if (tok === ",@") return list(S("unquote-splicing"), read());
    if (tok === "#(") {
      const items: Value[] = [];
      while (tokens[i] !== ")") {
        check(i < tokens.length, "Expected ) to close vector");
        items.push(read());
      }
      i++;
      return items;
    }
    if (tok === "(") {
      const items: Value[] = [];
      while (tokens[i] !== ")" && tokens[i] !== ".") {
        check(i < tokens.length, "Expected )");
        items.push(read());
      }
      const tail = tokens[i] === "." ? (i++, read()) : null;
      check(tokens[i++] === ")", "Expected )");
      return items.reduceRight<Value>((d, c) => new Pair(c, d), tail);
    }
    if (tok.startsWith('"')) return JSON.parse(tok);
    if (tok === "#t" || tok === "#true") return true;
    if (tok === "#f" || tok === "#false") return false;
    if (/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(tok)) {
      const n = Number(tok);
      if (Number.isFinite(n)) return n;
    }
    return S(tok);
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

// Special internal sentinel symbols for higher-order primitives that use the CEK trampoline.
const SPECIAL_APPLY = S("__apply__");
const SPECIAL_CALLCC = S("__callcc__");
const SPECIAL_MAP = S("__map__");
const SPECIAL_FOREACH = S("__for_each__");
const SPECIAL_FILTER = S("__filter__");
const SPECIAL_FOLD_LEFT = S("__fold_left__");
const SPECIAL_ANY = S("__any__");
const SPECIAL_EVERY = S("__every__");
const SPECIAL_FIND = S("__find__");
const SPECIAL_FORCE = S("__force__");

export function run(source: string, limit = 150000): Result {
  const global = new Env();
  const metadata = new Map<Value, HashTable>();
  let steps = 0;
  let output = "";
  let gensymCounter = 0;
  const frames: string[] = [];

  const indexCheck = (x: Value) => {
    check(Number.isInteger(x) && num(x) >= 0 && num(x) < 100000, "Invalid index");
    return num(x);
  };

  const writeOut = (s: string): Value => {
    check(output.length + s.length < 65536, "Output limit exceeded");
    output += s;
    return null;
  };

  function bindClosure(fn: Closure, args: Value[]): Env {
    const env = new Env(fn.env);
    let p = fn.params;
    let i = 0;
    while (p instanceof Pair) {
      check(i < args.length, "Missing argument" + (fn.label ? " for " + fn.label : ""));
      env.set(sym(p.car), args[i++]);
      p = p.cdr;
    }
    if (p !== null) {
      env.set(sym(p), list(...args.slice(i)));
    } else {
      check(i === args.length, "Too many arguments" + (fn.label ? " for " + fn.label : ""));
    }
    return env;
  }

  function getMetaTable(obj: Value): HashTable {
    let t = metadata.get(obj);
    if (!t) {
      t = new HashTable("eq");
      metadata.set(obj, t);
    }
    return t;
  }

  // Standard synchronous primitives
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
    square: (x) => num(x) * num(x),
    remainder: (x, y) => num(x) % num(y),
    modulo: (x, y) => ((num(x) % num(y)) + num(y)) % num(y),
    quotient: (x, y) => Math.trunc(num(x) / num(y)),
    "even?": (x) => num(x) % 2 === 0,
    "odd?": (x) => num(x) % 2 !== 0,
    "zero?": (x) => num(x) === 0,
    "positive?": (x) => num(x) > 0,
    "negative?": (x) => num(x) < 0,
    "integer?": (x) => typeof x === "number" && Number.isInteger(x),
    "exact?": (x) => typeof x === "number" && Number.isInteger(x),
    "inexact?": (x) => typeof x === "number" && !Number.isInteger(x),
    not: (x) => x === false,
    "eq?": (x, y) => x === y,
    "eqv?": (x, y) => x === y,
    "equal?": (x, y) => equalVal(x, y),
    "number?": (x) => typeof x === "number",
    "symbol?": (x) => typeof x === "symbol",
    "string?": (x) => typeof x === "string",
    "boolean?": (x) => typeof x === "boolean",
    "vector?": (x) => Array.isArray(x),
    "pair?": (x) => x instanceof Pair,
    "null?": (x) => x === null,
    "list?": (x) => isList(x),
    "procedure?": (x) =>
      typeof x === "function" ||
      x instanceof Closure ||
      x instanceof Continuation ||
      (typeof x === "symbol" && x.description?.startsWith("__") === true),
    "hash-table?": (x) => x instanceof HashTable,
    cons: (a, b) => new Pair(a, b),
    list,
    "set-car!": (x, y) => {
      pair(x).car = y;
      return S("ok");
    },
    "set-cdr!": (x, y) => {
      pair(x).cdr = y;
      return S("ok");
    },
    length: (x) => unpack(x).length,
    append: (...xs) => {
      if (!xs.length) return null;
      let acc = xs[xs.length - 1];
      for (let i = xs.length - 2; i >= 0; i--) {
        acc = unpack(xs[i]).reduceRight<Value>((d, c) => new Pair(c, d), acc);
      }
      return acc;
    },
    reverse: (x) => list(...unpack(x).reverse()),
    "list-ref": (x, n) => {
      const items = unpack(x);
      const idx = indexCheck(n);
      check(idx < items.length, "List index out of bounds");
      return items[idx];
    },
    "list-tail": (x, n) => {
      let k = indexCheck(n);
      let cur = x;
      while (k-- > 0) cur = pair(cur).cdr;
      return cur;
    },
    "list-head": (x, n) => list(...unpack(x).slice(0, indexCheck(n))),
    sublist: (x, start, end) => list(...unpack(x).slice(indexCheck(start), indexCheck(end))),
    "make-list": (n, fill = false) => list(...Array<Value>(indexCheck(n)).fill(fill)),
    iota: (n, start = 0, step = 1) => {
      const count = indexCheck(n);
      const s = num(start);
      const st = num(step);
      return list(...Array.from({ length: count }, (_, idx) => s + idx * st));
    },
    "list-copy": (x) => list(...unpack(x)),
    assoc: (key, x) => unpack(x).find((item) => equalVal(pair(item).car, key)) ?? false,
    assq: (key, x) => unpack(x).find((item) => pair(item).car === key) ?? false,
    assv: (key, x) => unpack(x).find((item) => pair(item).car === key) ?? false,
    member: (key, x) => {
      let cur = x;
      let guard = 25000;
      while (cur !== null && guard-- > 0) {
        if (equalVal(pair(cur).car, key)) return cur;
        cur = pair(cur).cdr;
      }
      return false;
    },
    memq: (key, x) => {
      let cur = x;
      let guard = 25000;
      while (cur !== null && guard-- > 0) {
        if (pair(cur).car === key) return cur;
        cur = pair(cur).cdr;
      }
      return false;
    },
    memv: (key, x) => {
      let cur = x;
      let guard = 25000;
      while (cur !== null && guard-- > 0) {
        if (pair(cur).car === key) return cur;
        cur = pair(cur).cdr;
      }
      return false;
    },
    delete: (key, x) => list(...unpack(x).filter((item) => !equalVal(item, key))),
    "delq": (key, x) => list(...unpack(x).filter((item) => item !== key)),
    "symbol->string": (x) => sym(x).description!,
    "string->symbol": (x) => S(str(x)),
    "number->string": (x) => String(num(x)),
    "string->number": (x) => {
      const n = Number(str(x));
      return Number.isFinite(n) ? n : false;
    },
    "string-append": (...xs) => {
      const out = xs.map(str).join("");
      check(out.length <= 200000, "String limit exceeded");
      return out;
    },
    "string-length": (x) => str(x).length,
    "string-ref": (x, i) => {
      const s = str(x);
      const idx = indexCheck(i);
      check(idx < s.length, "String index out of bounds");
      return s[idx];
    },
    substring: (x, a, b) => str(x).slice(indexCheck(a), indexCheck(b)),
    "string=?": (a, b) => str(a) === str(b),
    "string<?": (a, b) => str(a) < str(b),
    "string>?": (a, b) => str(a) > str(b),
    "string-contains": (hay, needle) => {
      const idx = str(hay).indexOf(str(needle));
      return idx >= 0 ? idx : false;
    },
    "string-split": (s, sep = " ") => list(...str(s).split(str(sep))),
    "string-join": (xs, sep = "") => unpack(xs).map(str).join(str(sep)),
    "regexp-match": (pattern, text) => {
      const re = new RegExp(str(pattern));
      const m = str(text).match(re);
      return m ? list(...m.map((v) => (v === undefined ? false : v))) : false;
    },
    "regexp-search": (pattern, text) => new RegExp(str(pattern)).test(str(text)),
    vector: (...xs) => xs,
    "make-vector": (n, fill = false) => Array<Value>(indexCheck(n)).fill(fill),
    "vector-length": (v) => vec(v).length,
    "vector-ref": (v, i) => {
      const arr = vec(v);
      const idx = indexCheck(i);
      check(idx < arr.length, "Vector index out of bounds");
      return arr[idx];
    },
    "vector-set!": (v, i, x) => {
      const arr = vec(v);
      const idx = indexCheck(i);
      check(idx < arr.length, "Vector index out of bounds");
      arr[idx] = x;
      return S("ok");
    },
    "vector->list": (v) => list(...vec(v)),
    "list->vector": (xs) => unpack(xs),
    "make-eq-hash-table": () => new HashTable("eq"),
    "make-equal-hash-table": () => new HashTable("equal"),
    "hash-table/get": (ht, k, fallback = false) => table(ht).get(k, fallback),
    "hash-table/put!": (ht, k, v) => {
      table(ht).put(k, v);
      return S("ok");
    },
    "hash-table/delete!": (ht, k) => {
      table(ht).remove(k);
      return S("ok");
    },
    "hash-table/->alist": (ht) => table(ht).toAlist(),
    "hash-table/keys": (ht) => table(ht).keys(),
    "attach-metadata!": (obj, key, val) => {
      getMetaTable(obj).put(key, val);
      return obj;
    },
    "get-metadata": (obj, key, fallback = false) => {
      const t = metadata.get(obj);
      return t ? t.get(key, fallback) : fallback;
    },
    "has-metadata?": (obj, key) => {
      const t = metadata.get(obj);
      return t ? t.has(key) : false;
    },
    "procedure-arity-min": (p) => {
      if (p instanceof Closure) {
        let count = 0;
        let cur = p.params;
        while (cur instanceof Pair) {
          count++;
          cur = cur.cdr;
        }
        return count;
      }
      return 0;
    },
    "procedure-arity-max": (p) => {
      if (p instanceof Closure) {
        let count = 0;
        let cur = p.params;
        while (cur instanceof Pair) {
          count++;
          cur = cur.cdr;
        }
        return cur === null ? count : false;
      }
      return false;
    },
    gensym: (prefix = "g") => S((typeof prefix === "symbol" ? prefix.description! : String(prefix)) + "_" + ++gensymCounter),
    "stream-car": (x) => pair(x).car,
    "stream-null?": (x) => x === null,
    display: (v) => writeOut(typeof v === "string" ? v : show(v)),
    write: (v) => writeOut(show(v)),
    pp: (v) => writeOut(show(v) + "\n"),
    newline: () => writeOut("\n"),
    assert: (cond, msg = "Assertion failed") => {
      check(cond !== false, typeof msg === "string" ? msg : show(msg));
      return true;
    },
    warn: (...xs) => writeOut("WARN: " + xs.map((x) => show(x)).join(" ") + "\n"),
    error: (...xs) => {
      throw Error(xs.map((x) => (typeof x === "string" ? x : show(x))).join(" "));
    },
  };

  for (const k of ["sin", "cos", "tan", "atan", "log", "exp", "floor", "ceiling", "round", "min", "max"] as const) {
    const fn = k === "ceiling" ? Math.ceil : Math[k];
    primitives[k] = (...xs) => (fn as (...a: number[]) => number)(...xs.map(num));
  }
  for (const k of ["=", "<", ">", "<=", ">="]) {
    primitives[k] = (...xs) =>
      xs.map(num).every((b, i, arr) => {
        if (!i) return true;
        const a = arr[i - 1];
        return k === "=" ? a === b : k === "<" ? a < b : k === ">" ? a > b : k === "<=" ? a <= b : a >= b;
      });
  }
  for (let n = 2; n < 32; n++) {
    const path = n.toString(2).slice(1).replace(/1/g, "a").replace(/0/g, "d");
    primitives["c" + path + "r"] = (x) =>
      path.split("").reduceRight<Value>((p, k) => (k === "a" ? pair(p).car : pair(p).cdr), x);
  }

  for (const [k, v] of Object.entries(primitives)) global.set(S(k), v);
  global.set(S("apply"), SPECIAL_APPLY);
  global.set(S("call/cc"), SPECIAL_CALLCC);
  global.set(S("call-with-current-continuation"), SPECIAL_CALLCC);
  global.set(S("map"), SPECIAL_MAP);
  global.set(S("for-each"), SPECIAL_FOREACH);
  global.set(S("filter"), SPECIAL_FILTER);
  global.set(S("fold-left"), SPECIAL_FOLD_LEFT);
  global.set(S("any"), SPECIAL_ANY);
  global.set(S("every"), SPECIAL_EVERY);
  global.set(S("find"), SPECIAL_FIND);
  global.set(S("force"), SPECIAL_FORCE);
  global.set(S("nil"), null);
  global.set(S("the-empty-stream"), null);
  global.set(S("true"), true);
  global.set(S("false"), false);

  // CEK Machine state
  type State =
    | { mode: "eval"; expr: Value; env: Env; kont: Kont | null }
    | { mode: "apply"; fn: Value; args: Value[]; kont: Kont | null }
    | { mode: "return"; val: Value; kont: Kont | null }
    | { mode: "qq"; expr: Value; level: number; env: Env; kont: Kont | null };

  function evalSequence(body: Value[], env: Env, kont: Kont | null): State {
    check(body.length > 0, "Missing expression");
    if (body.length === 1) return { mode: "eval", expr: body[0], env, kont };
    return { mode: "eval", expr: body[0], env, kont: { tag: "begin", rest: body.slice(1), env, next: kont } };
  }

  function applySpecial(fn: Value, args: Value[], kont: Kont | null): State {
    if (fn === SPECIAL_APPLY) {
      check(args.length >= 2, "apply expects procedure and argument list");
      const target = args[0];
      const middle = args.slice(1, -1);
      const tail = unpack(args[args.length - 1]);
      return { mode: "apply", fn: target, args: [...middle, ...tail], kont };
    }
    if (fn === SPECIAL_CALLCC) {
      check(args.length === 1, "call/cc expects one procedure");
      return { mode: "apply", fn: args[0], args: [new Continuation(kont)], kont };
    }
    if (fn === SPECIAL_MAP || fn === SPECIAL_FOREACH) {
      check(args.length >= 2, "map expects a procedure and at least one list");
      const proc = args[0];
      const cols = args.slice(1).map(unpack);
      const len = cols[0].length;
      check(cols.every((c) => c.length === len), "Expected equal-length lists in map");
      if (len === 0) return { mode: "return", val: fn === SPECIAL_FOREACH ? S("ok") : null, kont };
      const firstArgs = cols.map((c) => c[0]);
      return {
        mode: "apply",
        fn: proc,
        args: firstArgs,
        kont: { tag: "map-step", fn: proc, cols, index: 1, acc: [], isForEach: fn === SPECIAL_FOREACH, next: kont },
      };
    }
    if (fn === SPECIAL_FILTER) {
      check(args.length === 2, "filter expects predicate and list");
      const items = unpack(args[1]);
      if (!items.length) return { mode: "return", val: null, kont };
      return {
        mode: "apply",
        fn: args[0],
        args: [items[0]],
        kont: { tag: "filter-step", fn: args[0], items, index: 0, acc: [], next: kont },
      };
    }
    if (fn === SPECIAL_FOLD_LEFT) {
      check(args.length === 3, "fold-left expects proc, init, list");
      const items = unpack(args[2]);
      if (!items.length) return { mode: "return", val: args[1], kont };
      return {
        mode: "apply",
        fn: args[0],
        args: [args[1], items[0]],
        kont: { tag: "fold-step", fn: args[0], items, index: 1, next: kont },
      };
    }
    if (fn === SPECIAL_ANY || fn === SPECIAL_EVERY) {
      check(args.length === 2, "any/every expects predicate and list");
      const items = unpack(args[1]);
      const every = fn === SPECIAL_EVERY;
      if (!items.length) return { mode: "return", val: every, kont };
      return {
        mode: "apply",
        fn: args[0],
        args: [items[0]],
        kont: { tag: "any-step", fn: args[0], items, index: 1, every, next: kont },
      };
    }
    if (fn === SPECIAL_FIND) {
      check(args.length === 2, "find expects predicate and list");
      const items = unpack(args[1]);
      if (!items.length) return { mode: "return", val: false, kont };
      return {
        mode: "apply",
        fn: args[0],
        args: [items[0]],
        kont: { tag: "find-step", fn: args[0], items, index: 0, next: kont },
      };
    }
    if (fn === SPECIAL_FORCE) {
      check(args.length === 1, "force expects one argument");
      const v = args[0];
      if (!(v instanceof Thunk)) return { mode: "return", val: v, kont };
      if (v.done) return { mode: "return", val: v.value, kont };
      return { mode: "eval", expr: v.expr, env: v.env, kont: { tag: "force-memo", thunk: v, next: kont } };
    }
    throw Error("Expected a procedure");
  }

  function runProgram(program: Value[]): Value {
    if (!program.length) return null;
    let state: State = evalSequence(program, global, null);

    while (true) {
      check(++steps <= limit, "Step limit exceeded");

      if (state.mode === "eval") {
        const { expr, env, kont } = state;
        if (frames.length < 300) {
          const bindings =
            env === global
              ? ""
              : Array.from(env)
                  .slice(0, 4)
                  .map(([k, v]) => k.description + "=" + show(v, 8))
                  .join(" ");
          frames.push(show(expr, 18).slice(0, 180) + (bindings ? " | " + bindings.slice(0, 110) : ""));
        }
        if (typeof expr === "symbol") {
          const val = env.find(expr).get(expr)!;
          state = { mode: "return", val, kont };
          continue;
        }
        if (!(expr instanceof Pair)) {
          state = { mode: "return", val: expr, kont };
          continue;
        }
        const parts = unpack(expr);
        const op = parts[0];
        const a = parts.slice(1);
        const name = typeof op === "symbol" ? op.description : "";

        switch (name) {
          case "quote":
            check(a.length === 1, "quote expects one datum");
            state = { mode: "return", val: a[0], kont };
            continue;
          case "quasiquote":
            check(a.length === 1, "quasiquote expects one datum");
            state = { mode: "qq", expr: a[0], level: 1, env, kont };
            continue;
          case "if":
            check(a.length >= 2 && a.length <= 3, "if expects 2 or 3 forms");
            state = {
              mode: "eval",
              expr: a[0],
              env,
              kont: { tag: "if", consequent: a[1], alternate: a[2] ?? false, env, next: kont },
            };
            continue;
          case "when":
            check(a.length >= 2, "when expects test and body");
            state = {
              mode: "eval",
              expr: a[0],
              env,
              kont: { tag: "if", consequent: list(S("begin"), ...a.slice(1)), alternate: false, env, next: kont },
            };
            continue;
          case "unless":
            check(a.length >= 2, "unless expects test and body");
            state = {
              mode: "eval",
              expr: a[0],
              env,
              kont: { tag: "if", consequent: false, alternate: list(S("begin"), ...a.slice(1)), env, next: kont },
            };
            continue;
          case "begin":
            state = a.length ? evalSequence(a, env, kont) : { mode: "return", val: null, kont };
            continue;
          case "lambda":
            check(a.length >= 2, "lambda expects parameters and body");
            state = { mode: "return", val: new Closure(a[0], a.slice(1), env), kont };
            continue;
          case "define": {
            check(a.length >= 2, "define expects target and body");
            let head = a[0];
            let body = a.slice(1);
            // Support MIT/GNU Scheme curried define: (define ((f x) y) body)
            if (head instanceof Pair) {
              while (head.car instanceof Pair) {
                body = [list(S("lambda"), head.cdr, ...body)];
                head = head.car;
              }
              const fnName = sym(head.car);
              env.set(fnName, new Closure(head.cdr, body, env, fnName.description!));
              state = { mode: "return", val: S("ok"), kont };
            } else {
              const varName = sym(head);
              state = { mode: "eval", expr: body[0], env, kont: { tag: "define", name: varName, env, next: kont } };
            }
            continue;
          }
          case "set!":
            check(a.length === 2, "set! expects name and expression");
            state = { mode: "eval", expr: a[1], env, kont: { tag: "set", name: sym(a[0]), env, next: kont } };
            continue;
          case "delay":
            check(a.length === 1, "delay expects one expression");
            state = { mode: "return", val: new Thunk(a[0], env, true), kont };
            continue;
          case "cons-stream":
            check(a.length === 2, "cons-stream expects head and tail");
            state = {
              mode: "eval",
              expr: list(S("cons"), a[0], list(S("delay"), a[1])),
              env,
              kont,
            };
            continue;
          case "and":
            if (!a.length) state = { mode: "return", val: true, kont };
            else if (a.length === 1) state = { mode: "eval", expr: a[0], env, kont };
            else state = { mode: "eval", expr: a[0], env, kont: { tag: "and", rest: a.slice(1), env, next: kont } };
            continue;
          case "or":
            if (!a.length) state = { mode: "return", val: false, kont };
            else if (a.length === 1) state = { mode: "eval", expr: a[0], env, kont };
            else state = { mode: "eval", expr: a[0], env, kont: { tag: "or", rest: a.slice(1), env, next: kont } };
            continue;
          case "cond": {
            const clauses = a.map(unpack);
            if (!clauses.length) {
              state = { mode: "return", val: false, kont };
              continue;
            }
            const [first, ...rest] = clauses;
            if (first[0] === S("else")) {
              state = evalSequence(first.slice(1), env, kont);
            } else {
              state = {
                mode: "eval",
                expr: first[0],
                env,
                kont: { tag: "cond", clauses: [first, ...rest], env, next: kont },
              };
            }
            continue;
          }
          case "case": {
            check(a.length >= 2, "case expects key and clauses");
            const clauses = a.slice(1).map(unpack);
            state = {
              mode: "eval",
              expr: a[0],
              env,
              kont: { tag: "case", clauses, env, next: kont },
            };
            continue;
          }
          case "let":
          case "let*":
          case "letrec": {
            const restArgs = [...a];
            const tag = name === "let" && typeof restArgs[0] === "symbol" ? (restArgs.shift() as symbol) : null;
            check(restArgs.length >= 2, name + " expects bindings and body");
            const bindings = unpack(restArgs[0]).map(unpack);
            const names = bindings.map((b) => sym(b[0]));
            const vals = bindings.map((b) => b[1]);
            const body = restArgs.slice(1);
            const scope = new Env(env);
            if (tag) {
              const fn = new Closure(list(...names), body, scope, tag.description!);
              scope.set(tag, fn);
              if (!vals.length) {
                state = evalSequence(body, scope, kont);
              } else {
                state = {
                  mode: "eval",
                  expr: vals[0],
                  env,
                  kont: {
                    tag: "app-args",
                    fn,
                    done: [],
                    rest: vals.slice(1),
                    env,
                    next: kont,
                  },
                };
              }
              continue;
            }
            if (!vals.length) {
              state = evalSequence(body, scope, kont);
              continue;
            }
            if (name === "letrec") {
              for (const n of names) scope.set(n, null);
              state = {
                mode: "eval",
                expr: vals[0],
                env: scope,
                kont: { tag: "let-vals", names, vals: vals.slice(1), done: [], body, env: scope, scope, sequential: true, next: kont },
              };
            } else if (name === "let*") {
              state = {
                mode: "eval",
                expr: vals[0],
                env: scope,
                kont: { tag: "let-vals", names, vals: vals.slice(1), done: [], body, env: scope, scope, sequential: true, next: kont },
              };
            } else {
              state = {
                mode: "eval",
                expr: vals[0],
                env,
                kont: { tag: "let-vals", names, vals: vals.slice(1), done: [], body, env, scope, sequential: false, next: kont },
              };
            }
            continue;
          }
        }

        // Standard function application
        state = { mode: "eval", expr: op, env, kont: { tag: "app-op", args: a, env, next: kont } };
        continue;
      }

      if (state.mode === "qq") {
        const { expr, level, env, kont } = state;
        if (!(expr instanceof Pair)) {
          state = { mode: "return", val: expr, kont };
          continue;
        }
        const items = unpack(expr);
        if (items[0] === S("unquote") && level === 1) {
          state = { mode: "eval", expr: items[1], env, kont };
          continue;
        }
        const nextLevel =
          level + (items[0] === S("quasiquote") ? 1 : items[0] === S("unquote") ? -1 : 0);
        if (!items.length) {
          state = { mode: "return", val: null, kont };
          continue;
        }
        const first = items[0];
        if (first instanceof Pair && first.car === S("unquote-splicing") && nextLevel === 1) {
          state = {
            mode: "eval",
            expr: pair(first.cdr).car,
            env,
            kont: { tag: "qq-splice", prefix: [], rest: items.slice(1), level: nextLevel, env, next: kont },
          };
        } else {
          state = {
            mode: "qq",
            expr: first,
            level: nextLevel,
            env,
            kont: { tag: "qq-list", prefix: [], rest: items.slice(1), level: nextLevel, env, next: kont },
          };
        }
        continue;
      }

      if (state.mode === "apply") {
        const { fn, args, kont } = state;
        if (typeof fn === "function") {
          state = { mode: "return", val: fn(...args), kont };
          continue;
        }
        if (fn instanceof Closure) {
          const callEnv = bindClosure(fn, args);
          state = evalSequence(fn.body, callEnv, kont);
          continue;
        }
        if (fn instanceof Continuation) {
          check(args.length <= 1, "Continuation expects 0 or 1 argument");
          state = { mode: "return", val: args[0] ?? null, kont: fn.kont };
          continue;
        }
        if (typeof fn === "symbol") {
          state = applySpecial(fn, args, kont);
          continue;
        }
        throw Error("Expected a procedure, got " + show(fn, 16));
      }

      // state.mode === "return"
      const { val, kont } = state;
      if (!kont) return val;

      switch (kont.tag) {
        case "if":
          state = { mode: "eval", expr: val !== false ? kont.consequent : kont.alternate, env: kont.env, kont: kont.next };
          continue;
        case "begin":
          state = evalSequence(kont.rest, kont.env, kont.next);
          continue;
        case "define":
          kont.env.set(kont.name, val);
          state = { mode: "return", val: S("ok"), kont: kont.next };
          continue;
        case "set":
          kont.env.find(kont.name).set(kont.name, val);
          state = { mode: "return", val: S("ok"), kont: kont.next };
          continue;
        case "and":
          if (val === false) state = { mode: "return", val: false, kont: kont.next };
          else if (kont.rest.length === 1) state = { mode: "eval", expr: kont.rest[0], env: kont.env, kont: kont.next };
          else state = { mode: "eval", expr: kont.rest[0], env: kont.env, kont: { tag: "and", rest: kont.rest.slice(1), env: kont.env, next: kont.next } };
          continue;
        case "or":
          if (val !== false) state = { mode: "return", val, kont: kont.next };
          else if (kont.rest.length === 1) state = { mode: "eval", expr: kont.rest[0], env: kont.env, kont: kont.next };
          else state = { mode: "eval", expr: kont.rest[0], env: kont.env, kont: { tag: "or", rest: kont.rest.slice(1), env: kont.env, next: kont.next } };
          continue;
        case "cond": {
          const [cur, ...rest] = kont.clauses;
          if (val !== false) {
            if (cur.length === 1) {
              state = { mode: "return", val, kont: kont.next };
            } else if (cur[1] === S("=>")) {
              state = { mode: "eval", expr: cur[2], env: kont.env, kont: { tag: "cond-arrow", procExpr: val, env: kont.env, next: kont.next } };
            } else {
              state = evalSequence(cur.slice(1), kont.env, kont.next);
            }
          } else if (!rest.length) {
            state = { mode: "return", val: false, kont: kont.next };
          } else if (rest[0][0] === S("else")) {
            state = evalSequence(rest[0].slice(1), kont.env, kont.next);
          } else {
            state = { mode: "eval", expr: rest[0][0], env: kont.env, kont: { tag: "cond", clauses: rest, env: kont.env, next: kont.next } };
          }
          continue;
        }
        case "cond-arrow":
          state = { mode: "apply", fn: val, args: [kont.procExpr], kont: kont.next };
          continue;
        case "case": {
          const hit = kont.clauses.find((c) => c[0] === S("else") || unpack(c[0]).some((d) => equalVal(d, val)));
          state = hit ? evalSequence(hit.slice(1), kont.env, kont.next) : { mode: "return", val: false, kont: kont.next };
          continue;
        }
        case "let-vals": {
          const done = [...kont.done, val];
          if (kont.sequential) {
            kont.scope.set(kont.names[done.length - 1], val);
          }
          if (!kont.vals.length) {
            if (!kont.sequential) {
              kont.names.forEach((n, idx) => kont.scope.set(n, done[idx]));
            }
            state = evalSequence(kont.body, kont.scope, kont.next);
          } else {
            state = {
              mode: "eval",
              expr: kont.vals[0],
              env: kont.env,
              kont: { ...kont, vals: kont.vals.slice(1), done },
            };
          }
          continue;
        }
        case "app-op":
          if (!kont.args.length) {
            state = { mode: "apply", fn: val, args: [], kont: kont.next };
          } else {
            state = {
              mode: "eval",
              expr: kont.args[0],
              env: kont.env,
              kont: { tag: "app-args", fn: val, done: [], rest: kont.args.slice(1), env: kont.env, next: kont.next },
            };
          }
          continue;
        case "app-args": {
          const done = [...kont.done, val];
          if (!kont.rest.length) {
            state = { mode: "apply", fn: kont.fn, args: done, kont: kont.next };
          } else {
            state = {
              mode: "eval",
              expr: kont.rest[0],
              env: kont.env,
              kont: { ...kont, done, rest: kont.rest.slice(1) },
            };
          }
          continue;
        }
        case "qq-list":
        case "qq-splice": {
          const prefix = kont.tag === "qq-splice" ? [...kont.prefix, ...unpack(val)] : [...kont.prefix, val];
          if (!kont.rest.length) {
            state = { mode: "return", val: list(...prefix), kont: kont.next };
          } else {
            const nxt = kont.rest[0];
            if (nxt instanceof Pair && nxt.car === S("unquote-splicing") && kont.level === 1) {
              state = {
                mode: "eval",
                expr: pair(nxt.cdr).car,
                env: kont.env,
                kont: { tag: "qq-splice", prefix, rest: kont.rest.slice(1), level: kont.level, env: kont.env, next: kont.next },
              };
            } else {
              state = {
                mode: "qq",
                expr: nxt,
                level: kont.level,
                env: kont.env,
                kont: { tag: "qq-list", prefix, rest: kont.rest.slice(1), level: kont.level, env: kont.env, next: kont.next },
              };
            }
          }
          continue;
        }
        case "map-step": {
          const acc = kont.isForEach ? kont.acc : [...kont.acc, val];
          if (kont.index >= kont.cols[0].length) {
            state = { mode: "return", val: kont.isForEach ? S("ok") : list(...acc), kont: kont.next };
          } else {
            const nextArgs = kont.cols.map((c) => c[kont.index]);
            state = {
              mode: "apply",
              fn: kont.fn,
              args: nextArgs,
              kont: { ...kont, index: kont.index + 1, acc },
            };
          }
          continue;
        }
        case "filter-step": {
          const acc = val !== false ? [...kont.acc, kont.items[kont.index]] : kont.acc;
          const nextIdx = kont.index + 1;
          if (nextIdx >= kont.items.length) {
            state = { mode: "return", val: list(...acc), kont: kont.next };
          } else {
            state = {
              mode: "apply",
              fn: kont.fn,
              args: [kont.items[nextIdx]],
              kont: { ...kont, index: nextIdx, acc },
            };
          }
          continue;
        }
        case "fold-step": {
          if (kont.index >= kont.items.length) {
            state = { mode: "return", val, kont: kont.next };
          } else {
            state = {
              mode: "apply",
              fn: kont.fn,
              args: [val, kont.items[kont.index]],
              kont: { ...kont, index: kont.index + 1 },
            };
          }
          continue;
        }
        case "any-step": {
          if (!kont.every && val !== false) {
            state = { mode: "return", val, kont: kont.next };
          } else if (kont.every && val === false) {
            state = { mode: "return", val: false, kont: kont.next };
          } else if (kont.index >= kont.items.length) {
            state = { mode: "return", val: kont.every ? val : false, kont: kont.next };
          } else {
            state = {
              mode: "apply",
              fn: kont.fn,
              args: [kont.items[kont.index]],
              kont: { ...kont, index: kont.index + 1 },
            };
          }
          continue;
        }
        case "find-step": {
          if (val !== false) {
            state = { mode: "return", val: kont.items[kont.index], kont: kont.next };
          } else {
            const nextIdx = kont.index + 1;
            if (nextIdx >= kont.items.length) {
              state = { mode: "return", val: false, kont: kont.next };
            } else {
              state = {
                mode: "apply",
                fn: kont.fn,
                args: [kont.items[nextIdx]],
                kont: { ...kont, index: nextIdx },
              };
            }
          }
          continue;
        }
        case "force-memo":
          kont.thunk.value = val;
          kont.thunk.done = kont.thunk.memo;
          state = { mode: "return", val, kont: kont.next };
          continue;
      }
    }
  }

  try {
    check(source.length <= 260000, "Source code size limit exceeded");
    const program = parse(source);
    const value = show(runProgram(program));
    return { value, output, frames, steps };
  } catch (err) {
    return { error: (err as Error).message, value: "", output, frames, steps };
  }
}
