import type { Book } from "./engine";

// The Info edition interleaves definitions with prose. Only use the
// known code blocks from the named sections, skipping syntax templates.
function definitions(book: Book, id: string) {
  const reading = book.find((c) => c.id === id)!.reading;
  const forms: string[] = [];
  for (const m of reading.matchAll(/^( {5}| {10})\(define ([^\s()]+|\([^\s()]+)/gm)) {
    const name = m[2].replace("(", "");
    if (name.includes("<") || ["the-global-environment", "append"].includes(name)) continue;
    if (name === "input-prompt") break;
    const offset = m.index! + m[1].length;
    let depth = 0,
      quoted = false,
      comment = false;
    for (let i = offset; i < reading.length; i++) {
      const c = reading[i];
      if (c === "\n") comment = false;
      if (comment) continue;
      if (c === '"') quoted = !quoted;
      if (quoted) continue;
      if (c === ";") comment = true;
      if (c === "(") depth++;
      if (c === ")" && --depth === 0) {
        forms.push(reading.slice(offset, i + 1).replace(new RegExp("^" + m[1], "gm"), ""));
        break;
      }
    }
  }
  return forms.join("\n\n");
}
export function projects(book: Book) {
  const gather = (...ids: string[]) =>
    ids.map((id) => "; SICP " + id + "\n" + definitions(book, id)).join("\n\n");
  const primitives = ["+", "-", "*", "/", "=", "<", ">", "display", "pair?", "eq?"]
    .map((k) => "(list '" + k + " " + k + ")")
    .join("\n        ");
  return {
    evaluator:
      "(define apply-in-underlying-scheme apply)\n" +
      gather("4.1.1", "4.1.2", "4.1.3", "4.1.4").replace("<MORE PRIMITIVES>", primitives) +
      "\n(define global (setup-environment))\n(eval '(begin\n         (define (square x)\n           (* x x))\n         (square 9))\n      global)",
    machine:
      "(define (tagged-list? x tag)\n  (and (pair? x) (eq? (car x) tag)))\n" +
      gather("5.2.1", "5.2.2", "5.2.3") +
      "\n(define counter\n  (make-machine '(x) (list (list '+ +) (list '= =))\n    '((assign x (const 0))\n      loop (test (op =) (reg x) (const 7))\n      (branch (label end))\n      (assign x (op +) (reg x) (const 1))\n      (goto (label loop)) end)))\n(start counter)\n(get-register-contents counter 'x)",
    compiler:
      gather("4.1.2", "5.5.1", "5.5.2", "5.5.3", "5.5.4") +
      "\n(statements (compile '(lambda (x) (+ x 1)) 'val 'next))",
  };
}
