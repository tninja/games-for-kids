import type { Lang } from "./engine";

function tokenizeScheme(source: string) {
  return source.match(/;[^\n]*|"(?:\\.|[^"\\])*"|,@|[()`',]|[^\s()`',;"]+|"/g) ?? [];
}

export function sameSchemeText(a: string, b: string) {
  const left = tokenizeScheme(a),
    right = tokenizeScheme(b);
  return left.length === right.length && left.every((token, i) => token === right[i]);
}

export interface BracketCheck {
  ok: boolean;
  openCount: number;
  closeCount: number;
  missingClose: number;
  extraClose: number;
  problemLine: number;
  message: string;
}

// Inspect Scheme parentheses while skipping string literals and semicolon comments.
export function checkBrackets(source: string, lang: Lang): BracketCheck {
  let openCount = 0;
  let closeCount = 0;
  let extraClose = 0;
  let firstExtraLine = 0;
  const stack: number[] = [];
  let line = 1;
  let inString = false;
  let escaped = false;
  let inComment = false;

  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    if (ch === "\n") {
      line++;
      inComment = false;
      escaped = false;
      continue;
    }
    if (inComment) continue;
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === ";") {
      inComment = true;
      continue;
    }
    if (ch === '"') {
      inString = true;
      continue;
    }
    if (ch === "(") {
      openCount++;
      stack.push(line);
    } else if (ch === ")") {
      closeCount++;
      if (stack.length > 0) {
        stack.pop();
      } else {
        extraClose++;
        if (!firstExtraLine) firstExtraLine = line;
      }
    }
  }

  const missingClose = stack.length;
  const ok = missingClose === 0 && extraClose === 0 && !inString;

  let message = "";
  if (inString) {
    message = lang
      ? 'A text quote " was opened but never closed!'
      : '有一个双引号 " 打开了还没合上哦！';
  } else if (extraClose > 0) {
    message = lang
      ? `Extra closing ) near line ${firstExtraLine} (${extraClose} too many).`
      : `第 ${firstExtraLine} 行附近多了 ${extraClose} 个右括号 ) 哦。`;
  } else if (missingClose > 0) {
    const openLine = stack[stack.length - 1];
    message = lang
      ? `Missing ${missingClose} closing ) — check the ( on line ${openLine}.`
      : `还差 ${missingClose} 个右括号 ) —— 看看第 ${openLine} 行的 (。`;
  } else if (openCount === 0) {
    message = lang
      ? "Tip: Wrap Scheme spells in parentheses like (+ 2 3)."
      : "小提醒：Scheme 咒语用一对括号包起来，比如 (+ 2 3)。";
  } else {
    message = lang
      ? `All parentheses match! (${openCount} ${openCount === 1 ? "pair" : "pairs"})`
      : `括号全部配对啦！（共 ${openCount} 对）`;
  }

  return {
    ok,
    openCount,
    closeCount,
    missingClose,
    extraClose,
    problemLine: extraClose > 0 ? firstExtraLine : missingClose > 0 ? stack[stack.length - 1] : 0,
    message,
  };
}

export interface Diagnosis {
  title: string;
  body: string;
  suggestion: string;
}

// Translate Scheme errors and test mismatches into warm, specific advice for 10-year-olds.
export function diagnoseFailure(
  params: {
    error?: string;
    actual?: string;
    expected?: string;
    input?: string;
    source?: string;
  },
  lang: Lang,
): Diagnosis {
  const { error, actual = "", expected = "", input = "", source = "" } = params;
  const pick = (zh: string, en: string) => (lang ? en : zh);

  if (error) {
    if (error === "Unbound name: _") {
      return {
        title: pick("还有小空缺 _ 没填完哦！", "There is still a blank _ to fill!"),
        body: pick(
          "代码里的 _ 是留给你填空的占位符。",
          "The _ in the code is a blank spot waiting for your answer.",
        ),
        suggestion: pick(
          "把每个 _ 替换成数字、名字或一段小算式再运行。",
          "Replace each _ with a number, variable name, or mini spell, then try again.",
        ),
      };
    }
    if (error.startsWith("Unbound name:")) {
      const name = error.slice("Unbound name:".length).trim();
      return {
        title: pick(`学院还不认识“${name}”这个名字`, `The academy doesn't know "${name}" yet`),
        body: pick(
          `你用到了 ${name}，但还没有先定义它，或者拼写差了一点点。`,
          `Your spell uses "${name}", which hasn't been defined yet (or has a small typo).`,
        ),
        suggestion: pick(
          `检查 ${name} 有没有拼错大小写；如果是新名字，记得先用 (define ${name} ...) 教给学院！`,
          `Check the spelling of "${name}", or teach it first with (define ${name} ...).`,
        ),
      };
    }
    if (error === "Expected )" || error.includes("Unexpected token")) {
      const brackets = checkBrackets(source, lang);
      return {
        title: pick("括号没有配成对哦！", "Parentheses don't match up yet!"),
        body: brackets.message,
        suggestion: pick(
          "像剥洋葱一样，从最里面那一对 ( ) 开始数，每个 ( 都要找一个好朋友 )。",
          "Count from the innermost ( ) outward — every ( needs one matching ) buddy!",
        ),
      };
    }
    if (error === "Expected a procedure") {
      return {
        title: pick("括号最前面要放“动作/魔法名”！", "Put the action FIRST right after ( !"),
        body: pick(
          "Scheme 看到括号里的第一项是数字而不是魔法（比如写成了 (2 + 3) 或 ((5))）。",
          "Scheme found a number instead of an action right after ( — like (2 + 3) or ((5)).",
        ),
        suggestion: pick(
          "把 +、* 或过程名移到括号最前面，例如 (+ 2 3) 或 (* x x)。",
          "Move +, *, or your spell name right after (, like (+ 2 3) or (* x x).",
        ),
      };
    }
    if (error.includes("argument")) {
      return {
        title: pick("喂给魔法机器的材料数量不对！", "Wrong number of inputs for a spell!"),
        body:
          error === "Missing argument"
            ? pick("这台魔法机器还少了一份输入材料。", "A procedure was called with too few inputs.")
            : pick("这台魔法机器收到了多余的输入材料。", "A procedure was called with too many inputs."),
        suggestion: pick(
          "数一数 (define (名字 参数...)) 里写了几个参数，调用时就放几个数。",
          "Count how many inputs the spell expects in its (define (...)) and pass that exact count.",
        ),
      };
    }
    if (error === "Division by zero") {
      return {
        title: pick("不能除以 0 哦！", "Oops — division by zero!"),
        body: pick(
          "把东西分成 0 份是没有意义的，所以除法停了下来。",
          "Splitting a number into 0 parts isn't allowed.",
        ),
        suggestion: pick(
          "用 (if (= n 0) ... (/ ... n)) 先把 0 拦住，这样就不会真的除以 0 了。",
          "Guard it with (if (= n 0) ... (/ ... n)) so division only runs when n is not 0.",
        ),
      };
    }
    if (error === "Expected a number") {
      return {
        title: pick("算术魔法只能吃数字哦！", "Math spells only accept numbers!"),
        body: pick(
          "你把一个列表、符号或函数本身传给了 +、-、*、/。",
          "Something other than a number (like a list or procedure) was passed to +, -, *, or /.",
        ),
        suggestion: pick(
          "检查是不是忘了用 (car ...) 取出数字，或忘了给函数加括号去调用它。",
          "Check if you need (car ...) to grab a number, or parentheses to actually call a procedure.",
        ),
      };
    }
    if (error === "Expected a pair") {
      return {
        title: pick("car / cdr 只能打开有东西的盒子！", "car / cdr needs a non-empty box!"),
        body: pick(
          "你试着从一个空列表 '() 或普通数字里用 car / cdr 取东西。",
          "You tried to use car or cdr on an empty list '() or a plain number.",
        ),
        suggestion: pick(
          "先用 (if (null? xs) ...) 检查列表是不是空了，再调用 car 和 cdr。",
          "Check (if (null? xs) ...) first before calling car or cdr.",
        ),
      };
    }
    if (error === "Step limit" || error.includes("stack") || error.includes("Timed out") || error.includes("超时")) {
      return {
        title: pick("魔法进入了无限循环！", "Your spell ran in an endless loop!"),
        body: pick(
          "咒语一直在重复调用自己，没有走到停下来的出口。",
          "The spell kept repeating forever without hitting a stopping case.",
        ),
        suggestion: pick(
          "检查 (if ...) 或 (cond ...) 的停止条件，并确认每次递归时数字都在变小、列表都在变短。",
          "Check your stopping condition in (if ...) or (cond ...) and make sure the input shrinks each step.",
        ),
      };
    }
    if (error === "Missing expression") {
      return {
        title: pick("编辑器里还没有完整的咒语哦", "There is no spell to run yet"),
        body: pick("请写一段 Scheme 表达式再点运行。", "Write a Scheme expression first, then press Run."),
        suggestion: pick("可以点下面的“代码积木”按钮帮自己开头！", "Try tapping one of the Code Chips below to get started!"),
      };
    }
    return {
      title: pick("施法遇到一点小状况", "The spell ran into a small snag"),
      body: error,
      suggestion: pick("点下面的“分级提示”一步步看看思路吧！", "Open the next Hint below to walk through it step by step!"),
    };
  }

  // No runtime error, but result didn't match expected output.
  if (actual === "#procedure") {
    return {
      title: pick("你交出的是“机器本身”，还没启动它！", "You returned the machine itself instead of running it!"),
      body: pick(
        "结果是 #procedure，说明这里返回的是一个函数，但题目想要算出具体的值。",
        "The result was #procedure, meaning a procedure came back instead of its output value.",
      ),
      suggestion: pick(
        "检查有没有少写一对括号去调用它，例如把 f 改成 (f x)。",
        "Check if you need parentheses to call it, like (f x) instead of f.",
      ),
    };
  }
  if (actual === "ok") {
    return {
      title: pick("咒语存好了，但还没有返回结果哦", "The spell was saved, but nothing was returned"),
      body: pick(
        "(define ...) 会返回 ok。如果题目要你算一个结果，最后一行要写出表达式。",
        "(define ...) returns ok. If the puzzle asks for a value, put that expression on the last line.",
      ),
      suggestion: pick(
        "点开第 3 级提示看看填空骨架长什么样！",
        "Check Hint 3 to see the exact shape of the answer!",
      ),
    };
  }

  return {
    title: pick("离目标很近啦，结果差了一点点！", "Close! The output doesn't match the goal yet."),
    body: input
      ? pick(
          `测试 ${input} 时，你的咒语算出 ${actual}，但目标想要 ${expected}。`,
          `For ${input}, your spell gave ${actual}, but the goal is ${expected}.`,
        )
      : pick(
          `你的咒语算出 ${actual || "(空)"}，但目标想要 ${expected || "另一个值"}。`,
          `Your spell gave ${actual || "(nothing)"}, while the goal is ${expected || "a different value"}.`,
        ),
    suggestion: pick(
      "点“查看下一级提示”免费看拆步讲解或一键填入骨架，完全不扣分哦！",
      "Tap the next Hint below (100% free!) for a step-by-step walkthrough or a fill-in skeleton.",
    ),
  };
}
