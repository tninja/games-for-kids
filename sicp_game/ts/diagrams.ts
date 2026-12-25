import type { Lang } from "./engine";

type Copy = [string, string];

function pick(lang: Lang, copy: Copy) {
  return copy[lang];
}

// Native bilingual SVG concept diagrams tailored for 10-year-old learners.
// Every diagram uses warm storybook colors, large labels, and concrete numbers.
export function renderDiagram(id: string, lang: Lang): string {
  const t = (zh: string, en: string) => pick(lang, [zh, en]);
  const svg = renderDiagramBody(id, t);
  return svg.replace(
    "<svg ",
    '<svg font-family="system-ui, -apple-system, PingFang SC, sans-serif" ',
  );
}

function renderDiagramBody(id: string, t: (zh: string, en: string) => string): string {
  switch (id) {
    case "prefix-cauldron":
      return `<svg viewBox="0 0 560 190" class="concept-svg" role="img" aria-label="${t("前缀表达式魔法锅", "Prefix spell cauldron")}">
        <rect x="6" y="6" width="548" height="178" rx="18" fill="#fff9eb" stroke="#e4c68e" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#7c4a1d">${t("规则：动词放最前面，先算里面的小括号！", "Rule: Put the action FIRST, solve inner ( ) first!")}</text>
        <rect x="24" y="48" width="210" height="114" rx="14" fill="#eef8f6" stroke="#62a89e" stroke-width="2"/>
        <text x="129" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#1d655f">${t("1. 先算里层小锅", "1. Inner Cauldron First")}</text>
        <rect x="52" y="84" width="154" height="38" rx="10" fill="#1f3b52"/>
        <text x="129" y="108" text-anchor="middle" font-size="18" font-family="monospace" font-weight="700" fill="#ffd97d">(* 2 4)</text>
        <text x="129" y="146" text-anchor="middle" font-size="15" font-weight="700" fill="#1d655f">2 × 4 = 8</text>
        <path d="M242 105 L292 105" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
        <polygon points="292,98 308,105 292,112" fill="#d97706"/>
        <rect x="316" y="48" width="220" height="114" rx="14" fill="#fef3d8" stroke="#e09f3e" stroke-width="2"/>
        <text x="426" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#8a4b08">${t("2. 把 8 放回外层大锅", "2. Drop 8 into Outer Cauldron")}</text>
        <rect x="344" y="84" width="164" height="38" rx="10" fill="#1f3b52"/>
        <text x="426" y="108" text-anchor="middle" font-size="18" font-family="monospace" font-weight="700" fill="#9bf6ff">(+ 1 8)</text>
        <text x="426" y="146" text-anchor="middle" font-size="15" font-weight="700" fill="#8a4b08">${t("结果 = 9 ✨", "Result = 9 ✨")}</text>
      </svg>`;

    case "name-tag":
      return `<svg viewBox="0 0 560 185" class="concept-svg" role="img" aria-label="${t("命名魔法罐", "Labeled magic jar")}">
        <rect x="6" y="6" width="548" height="173" rx="18" fill="#f4fbff" stroke="#9ecae8" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1b4965">${t("define = 给宝物贴上名字标签，以后直接叫名字！", "define = Stick a name label on a jar, then reuse the name!")}</text>
        <rect x="28" y="54" width="175" height="44" rx="10" fill="#1f3b52"/>
        <text x="115" y="81" text-anchor="middle" font-size="15" font-family="monospace" font-weight="700" fill="#ffe082">(define gems 4)</text>
        <path d="M210 76 L246 76" stroke="#2a9d8f" stroke-width="4" stroke-linecap="round"/>
        <polygon points="246,70 260,76 246,82" fill="#2a9d8f"/>
        <rect x="268" y="46" width="106" height="112" rx="18" fill="#fff4cc" stroke="#d9822b" stroke-width="3"/>
        <rect x="282" y="38" width="78" height="16" rx="6" fill="#d9822b"/>
        <rect x="280" y="66" width="82" height="26" rx="7" fill="#1b4965"/>
        <text x="321" y="84" text-anchor="middle" font-size="14" font-family="monospace" font-weight="700" fill="#fff">gems</text>
        <text x="321" y="132" text-anchor="middle" font-size="30" font-weight="800" fill="#b45309">4</text>
        <path d="M382 102 L416 102" stroke="#2a9d8f" stroke-width="4" stroke-linecap="round"/>
        <polygon points="416,96 430,102 416,108" fill="#2a9d8f"/>
        <rect x="436" y="54" width="102" height="96" rx="14" fill="#e9f7ef" stroke="#48a879" stroke-width="2"/>
        <text x="487" y="84" text-anchor="middle" font-size="13" font-family="monospace" font-weight="700" fill="#1b4332">(+ gems 2)</text>
        <text x="487" y="110" text-anchor="middle" font-size="13" font-family="monospace" fill="#2d6a4f">(+ 4 2)</text>
        <text x="487" y="136" text-anchor="middle" font-size="18" font-weight="800" fill="#1b4332">→ 6</text>
      </svg>`;

    case "spell-machine":
      return `<svg viewBox="0 0 560 195" class="concept-svg" role="img" aria-label="${t("魔法加工机", "Magic spell machine")}">
        <rect x="6" y="6" width="548" height="183" rx="18" fill="#fff9f0" stroke="#e6be8a" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#7c3f1c">${t("过程 = 一台魔法加工机：丢进输入 x，照食谱吐出结果！", "Procedure = A Magic Machine: drop input x in, get the result out!")}</text>
        <rect x="26" y="74" width="96" height="58" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
        <text x="74" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">${t("输入 x", "Input x")}</text>
        <text x="74" y="121" text-anchor="middle" font-size="22" font-weight="800" fill="#0c4a6e">5</text>
        <path d="M128 103 L166 103" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
        <polygon points="166,96 180,103 166,110" fill="#0284c7"/>
        <rect x="184" y="48" width="192" height="114" rx="18" fill="#1d5c57" stroke="#f4b942" stroke-width="3"/>
        <text x="280" y="74" text-anchor="middle" font-size="15" font-family="monospace" font-weight="700" fill="#ffe082">square</text>
        <rect x="206" y="86" width="148" height="36" rx="9" fill="#103835"/>
        <text x="280" y="109" text-anchor="middle" font-size="16" font-family="monospace" font-weight="700" fill="#fff">(* x x)</text>
        <text x="280" y="146" text-anchor="middle" font-size="13" fill="#c7f5e8">${t("把 x 换成 5 → (* 5 5)", "Put 5 in x → (* 5 5)")}</text>
        <path d="M382 103 L420 103" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
        <polygon points="420,96 434,103 420,110" fill="#16a34a"/>
        <rect x="438" y="74" width="96" height="58" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
        <text x="486" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">${t("输出", "Output")}</text>
        <text x="486" y="121" text-anchor="middle" font-size="22" font-weight="800" fill="#14532d">25</text>
      </svg>`;

    case "gate-fork":
      return `<svg viewBox="0 0 560 205" class="concept-svg" role="img" aria-label="${t("岔路口守门人 if", "Fork in the road if")}">
        <rect x="6" y="6" width="548" height="193" rx="18" fill="#f6fbf6" stroke="#9ac9a8" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1f5c3a">${t("if 守门人只走选中的那条路，另一条路根本不会运行！", "Gatekeeper if ONLY walks the chosen road — the other road stays asleep!")}</text>
        <rect x="178" y="44" width="204" height="44" rx="14" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>
        <text x="280" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">${t("1. 检查问题", "1. Ask the Question")}</text>
        <text x="280" y="81" text-anchor="middle" font-size="15" font-family="monospace" font-weight="700" fill="#422006">(= n 0) ?</text>
        <path d="M228 88 L154 126" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M332 88 L406 126" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round"/>
        <text x="164" y="108" font-size="12" font-weight="800" fill="#15803d">${t("是的 (#t)", "YES (#t)")}</text>
        <text x="368" y="108" font-size="12" font-weight="800" fill="#b91c1c">${t("不是 (#f)", "NO (#f)")}</text>
        <rect x="34" y="128" width="220" height="56" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
        <text x="144" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">${t("2. 成立时走这里", "2. True Branch")}</text>
        <text x="144" y="172" text-anchor="middle" font-size="15" font-family="monospace" font-weight="700" fill="#14532d">7</text>
        <rect x="306" y="128" width="220" height="56" rx="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
        <text x="416" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">${t("3. 不成立时走这里", "3. False Branch")}</text>
        <text x="416" y="172" text-anchor="middle" font-size="15" font-family="monospace" font-weight="700" fill="#7f1d1d">(/ 12 n)</text>
      </svg>`;

    case "order-boxes":
      return `<svg viewBox="0 0 560 205" class="concept-svg" role="img" aria-label="${t("心急巫师与省力巫师", "Eager vs Lazy wizard")}">
        <rect x="6" y="6" width="548" height="193" rx="18" fill="#fdf8ff" stroke="#c8b3e6" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#581c87">${t("(test 0 (p)) —— (p) 是个永远打不开的无限套娃盒！", "(test 0 (p)) — (p) is an endless trap box that never stops opening!")}</text>
        <rect x="22" y="46" width="250" height="138" rx="14" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
        <text x="147" y="70" text-anchor="middle" font-size="14" font-weight="800" fill="#be123c">${t("应用序：心急巫师", "Applicative: Eager Wizard")}</text>
        <text x="147" y="94" text-anchor="middle" font-size="12" fill="#881337">${t("进门前先把所有盒子都拆开：", "Opens EVERY box before entering:")}</text>
        <rect x="46" y="106" width="76" height="32" rx="8" fill="#dcfce7" stroke="#16a34a"/>
        <text x="84" y="127" text-anchor="middle" font-size="13" font-family="monospace" font-weight="700" fill="#14532d">x = 0 ✓</text>
        <rect x="136" y="106" width="112" height="32" rx="8" fill="#fecdd3" stroke="#e11d48"/>
        <text x="192" y="127" text-anchor="middle" font-size="13" font-family="monospace" font-weight="700" fill="#881337">(p)→(p)→∞</text>
        <text x="147" y="168" text-anchor="middle" font-size="13" font-weight="800" fill="#be123c">${t("卡在 (p) 里出不来 → loop!", "Stuck forever in (p) → loop!")}</text>
        <rect x="288" y="46" width="250" height="138" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
        <text x="413" y="70" text-anchor="middle" font-size="14" font-weight="800" fill="#047857">${t("正则序：省力巫师", "Normal: Lazy Wizard")}</text>
        <text x="413" y="94" text-anchor="middle" font-size="12" fill="#065f46">${t("先把盒子原样带进去，用到才拆：", "Waits until a box is actually needed:")}</text>
        <rect x="312" y="106" width="202" height="32" rx="8" fill="#d1fae5" stroke="#059669"/>
        <text x="413" y="127" text-anchor="middle" font-size="13" font-family="monospace" font-weight="700" fill="#064e3b">(if (= 0 0) 0 (p))</text>
        <text x="413" y="168" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">${t("0=0 成立，直接返回 0！", "0=0 is true! Skips (p) → 0!")}</text>
      </svg>`;

    case "newton-square":
      return `<svg viewBox="0 0 560 195" class="concept-svg" role="img" aria-label="${t("猜正方形边长", "Guessing a square tile side")}">
        <rect x="6" y="6" width="548" height="183" rx="18" fill="#fffbeb" stroke="#e5c07b" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e">${t("面积 16 的正方形瓷砖：猜太小就和搭档取平均！", "Area 16 tile: average your guess g with its partner 16 ÷ g!")}</text>
        <rect x="38" y="54" width="32" height="92" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
        <text x="54" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">2 × 8</text>
        <text x="116" y="96" text-anchor="middle" font-size="12" fill="#78350f">${t("猜 2 太窄", "Guess 2: too thin")}</text>
        <text x="116" y="114" text-anchor="middle" font-size="12" font-family="monospace" fill="#92400e">(2 + 8) ÷ 2</text>
        <path d="M168 102 L202 102" stroke="#d97706" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="202,96 214,102 202,108" fill="#d97706"/>
        <rect x="224" y="64" width="76" height="62" rx="6" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
        <text x="262" y="100" text-anchor="middle" font-size="13" font-weight="800" fill="#9a3412">5 × 3.2</text>
        <text x="262" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">${t("更像正方形！", "Closer!")}</text>
        <path d="M312 102 L346 102" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="346,96 358,102 346,108" fill="#16a34a"/>
        <rect x="372" y="60" width="78" height="78" rx="8" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/>
        <text x="411" y="104" text-anchor="middle" font-size="15" font-weight="800" fill="#14532d">4 × 4</text>
        <text x="411" y="164" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">${t("完美正方形！", "Exact square!")}</text>
        <text x="498" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">${t("一步步", "Step by step")}</text>
        <text x="498" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">${t("越猜越准", "gets closer!")}</text>
      </svg>`;

    case "double-halve":
      return `<svg viewBox="0 0 560 195" class="concept-svg" role="img" aria-label="${t("加倍减半快速乘法", "Doubling and halving multiplication")}">
        <rect x="6" y="6" width="548" height="183" rx="18" fill="#f0fdf9" stroke="#7dd3bd" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#115e59">${t("商人的小妙招：右边是偶数时，左边翻倍、右边减半，总数不变！", "Merchant trick: when b is even, double a and halve b — total stays equal!")}</text>
        <rect x="24" y="54" width="142" height="106" rx="14" fill="#fff" stroke="#14b8a6" stroke-width="2"/>
        <text x="95" y="80" text-anchor="middle" font-size="16" font-family="monospace" font-weight="800" fill="#0f766e">(mul 4 6)</text>
        <text x="95" y="106" text-anchor="middle" font-size="12" fill="#134e4a">${t("6 是偶数！", "6 is even!")}</text>
        <text x="95" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#0d9488">${t("4翻倍→8，6减半→3", "4→8, 6→3")}</text>
        <path d="M174 107 L198 107" stroke="#0f766e" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="198,101 210,107 198,113" fill="#0f766e"/>
        <rect x="214" y="54" width="150" height="106" rx="14" fill="#fff" stroke="#f59e0b" stroke-width="2"/>
        <text x="289" y="80" text-anchor="middle" font-size="16" font-family="monospace" font-weight="800" fill="#b45309">(mul 8 3)</text>
        <text x="289" y="106" text-anchor="middle" font-size="12" fill="#78350f">${t("3 是奇数！", "3 is odd!")}</text>
        <text x="289" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">${t("先拿出一份 8 + (mul 8 2)", "Peel 8 + (mul 8 2)")}</text>
        <path d="M372 107 L396 107" stroke="#0f766e" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="396,101 408,107 396,113" fill="#0f766e"/>
        <rect x="412" y="54" width="124" height="106" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
        <text x="474" y="82" text-anchor="middle" font-size="13" font-family="monospace" font-weight="700" fill="#166534">8 + 16</text>
        <text x="474" y="114" text-anchor="middle" font-size="24" font-weight="800" fill="#14532d">= 24</text>
        <text x="474" y="142" text-anchor="middle" font-size="11" fill="#15803d">${t("b=0 时停下返回 0", "Stop at b=0 → 0")}</text>
      </svg>`;

    case "machine-chain":
      return `<svg viewBox="0 0 560 190" class="concept-svg" role="img" aria-label="${t("串联两台魔法机器", "Chaining two spell machines")}">
        <rect x="6" y="6" width="548" height="178" rx="18" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#5b21b6">${t("(compose f g) = 把两台机器串成流水线：先过 g，再过 f！", "(compose f g) = Hook two machines together: run g FIRST, then f!")}</text>
        <circle cx="58" cy="108" r="28" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
        <text x="58" y="115" text-anchor="middle" font-size="20" font-weight="800" fill="#0c4a6e">6</text>
        <path d="M90 108 L122 108" stroke="#6366f1" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="122,102 134,108 122,114" fill="#6366f1"/>
        <rect x="138" y="66" width="120" height="84" rx="14" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2.5"/>
        <text x="198" y="94" text-anchor="middle" font-size="15" font-weight="800" fill="#4c1d95">${t("机器 g", "Machine g")}</text>
        <text x="198" y="120" text-anchor="middle" font-size="14" font-family="monospace" fill="#5b21b6">(+ x 1)</text>
        <text x="198" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">6 → 7</text>
        <path d="M262 108 L296 108" stroke="#6366f1" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="296,102 308,108 296,114" fill="#6366f1"/>
        <rect x="312" y="66" width="120" height="84" rx="14" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/>
        <text x="372" y="94" text-anchor="middle" font-size="15" font-weight="800" fill="#92400e">${t("机器 f", "Machine f")}</text>
        <text x="372" y="120" text-anchor="middle" font-size="14" font-family="monospace" fill="#78350f">(* x x)</text>
        <text x="372" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">7 → 49</text>
        <path d="M436 108 L466 108" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="466,102 478,108 466,114" fill="#16a34a"/>
        <circle cx="508" cy="108" r="28" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
        <text x="508" y="115" text-anchor="middle" font-size="20" font-weight="800" fill="#14532d">49</text>
      </svg>`;

    case "pair-box":
      return `<svg viewBox="0 0 560 190" class="concept-svg" role="img" aria-label="${t("双格百宝箱 cons car cdr", "Two-pocket treasure box cons car cdr")}">
        <rect x="6" y="6" width="548" height="178" rx="18" fill="#fff8ec" stroke="#e4b97c" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e">${t("cons 造一个双格百宝箱：car 拿左格，cdr 拿右格！", "cons builds a 2-pocket box: car grabs Left, cdr grabs Right!")}</text>
        <rect x="155" y="50" width="250" height="76" rx="14" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
        <line x1="280" y1="50" x2="280" y2="126" stroke="#b45309" stroke-width="3"/>
        <text x="217" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">car (${t("左格", "Left")})</text>
        <text x="217" y="110" text-anchor="middle" font-size="26" font-weight="800" fill="#1e3a8a">2</text>
        <text x="342" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">cdr (${t("右格", "Right")})</text>
        <text x="342" y="110" text-anchor="middle" font-size="26" font-weight="800" fill="#15803d">9</text>
        <text x="280" y="150" text-anchor="middle" font-size="14" font-family="monospace" font-weight="700" fill="#78350f">(cons 2 9)</text>
        <text x="150" y="172" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">lower-bound → (car x)</text>
        <text x="410" y="172" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">upper-bound → (cdr x)</text>
      </svg>`;

    case "bead-train":
      return `<svg viewBox="0 0 560 195" class="concept-svg" role="img" aria-label="${t("列表小火车", "List bead train")}">
        <rect x="6" y="6" width="548" height="183" rx="18" fill="#f0f9ff" stroke="#7cc4f5" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#0369a1">${t("列表 = 一节节连起来的小火车：car 是第一节货，cdr 是后面整串车厢！", "List = A linked train: car is the first cargo, cdr is the rest of the train!")}</text>
        <rect x="30" y="68" width="96" height="58" rx="12" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
        <line x1="88" y1="68" x2="88" y2="126" stroke="#0284c7" stroke-width="2"/>
        <text x="59" y="105" text-anchor="middle" font-size="22" font-weight="800" fill="#0c4a6e">23</text>
        <circle cx="107" cy="97" r="6" fill="#0284c7"/>
        <path d="M113 97 L154 97" stroke="#0284c7" stroke-width="3"/>
        <polygon points="154,91 166,97 154,103" fill="#0284c7"/>
        <rect x="170" y="68" width="96" height="58" rx="12" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
        <line x1="228" y1="68" x2="228" y2="126" stroke="#0284c7" stroke-width="2"/>
        <text x="199" y="105" text-anchor="middle" font-size="22" font-weight="800" fill="#0c4a6e">72</text>
        <circle cx="247" cy="97" r="6" fill="#0284c7"/>
        <path d="M253 97 L294 97" stroke="#0284c7" stroke-width="3"/>
        <polygon points="294,91 306,97 294,103" fill="#0284c7"/>
        <rect x="310" y="68" width="96" height="58" rx="12" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/>
        <line x1="368" y1="68" x2="368" y2="126" stroke="#d97706" stroke-width="2"/>
        <text x="339" y="105" text-anchor="middle" font-size="22" font-weight="800" fill="#92400e">34</text>
        <text x="387" y="103" text-anchor="middle" font-size="16" font-weight="800" fill="#b45309">∅</text>
        <rect x="432" y="68" width="102" height="58" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
        <text x="483" y="95" text-anchor="middle" font-size="14" font-family="monospace" font-weight="700" fill="#334155">'()</text>
        <text x="483" y="114" text-anchor="middle" font-size="11" fill="#475569">${t("空车尾 null?", "Empty end")}</text>
        <text x="59" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">car → 23</text>
        <text x="240" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">cdr → (72 34)</text>
        <text x="388" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">${t("最后一节：(null? (cdr xs))!", "Last car: (null? (cdr xs))!")}</text>
      </svg>`;

    case "map-factory":
      return `<svg viewBox="0 0 560 190" class="concept-svg" role="img" aria-label="${t("map 魔法传送带", "map magic conveyor belt")}">
        <rect x="6" y="6" width="548" height="178" rx="18" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#065f46">${t("map = 魔法传送带：把同一台机器逐个盖在列表的每一项上！", "map = Magic Conveyor Belt: stamp EVERY item in a list with one machine!")}</text>
        <rect x="26" y="76" width="144" height="52" rx="12" fill="#fff" stroke="#059669" stroke-width="2"/>
        <text x="98" y="108" text-anchor="middle" font-size="17" font-family="monospace" font-weight="800" fill="#064e3b">(1 2 3 4)</text>
        <path d="M174 102 L208 102" stroke="#059669" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="208,96 220,102 208,108" fill="#059669"/>
        <rect x="224" y="54" width="124" height="96" rx="16" fill="#047857" stroke="#facc15" stroke-width="3"/>
        <text x="286" y="84" text-anchor="middle" font-size="15" font-family="monospace" font-weight="800" fill="#fef08a">map</text>
        <text x="286" y="110" text-anchor="middle" font-size="14" font-family="monospace" fill="#fff">square</text>
        <text x="286" y="134" text-anchor="middle" font-size="11" fill="#a7f3d0">${t("逐个平方", "square each")}</text>
        <path d="M352 102 L386 102" stroke="#059669" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="386,96 398,102 386,108" fill="#059669"/>
        <rect x="402" y="76" width="134" height="52" rx="12" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.5"/>
        <text x="469" y="108" text-anchor="middle" font-size="17" font-family="monospace" font-weight="800" fill="#854d0e">(1 4 9 16)</text>
      </svg>`;

    case "nested-boxes":
      return `<svg viewBox="0 0 560 198" class="concept-svg" role="img" aria-label="${t("套娃盒子里的宝藏", "Treasure inside nested boxes")}">
        <rect x="6" y="6" width="548" height="186" rx="18" fill="#fff7ed" stroke="#fdba74" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#9a3412">${t("盒子里面套盒子：cdr 往右跳一格，car 打开当前盒子！", "Boxes inside boxes: cdr hops right, car opens the current box!")}</text>
        <rect x="34" y="48" width="492" height="114" rx="16" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>
        <rect x="54" y="76" width="66" height="58" rx="10" fill="#fff" stroke="#f97316" stroke-width="2"/>
        <text x="87" y="112" text-anchor="middle" font-size="22" font-weight="800" fill="#7c2d12">1</text>
        <rect x="136" y="76" width="66" height="58" rx="10" fill="#fff" stroke="#f97316" stroke-width="2"/>
        <text x="169" y="112" text-anchor="middle" font-size="22" font-weight="800" fill="#7c2d12">3</text>
        <rect x="218" y="60" width="186" height="90" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
        <text x="311" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">${t("第 3 格是个小盒子 (5 7)", "3rd slot is a box (5 7)")}</text>
        <rect x="236" y="86" width="62" height="50" rx="8" fill="#fff" stroke="#d97706" stroke-width="2"/>
        <text x="267" y="118" text-anchor="middle" font-size="20" font-weight="800" fill="#78350f">5</text>
        <rect x="320" y="86" width="64" height="50" rx="8" fill="#bbf7d0" stroke="#16a34a" stroke-width="3"/>
        <text x="352" y="119" text-anchor="middle" font-size="22" font-weight="800" fill="#14532d">7 ⭐</text>
        <rect x="424" y="76" width="80" height="58" rx="10" fill="#fff" stroke="#f97316" stroke-width="2"/>
        <text x="464" y="112" text-anchor="middle" font-size="22" font-weight="800" fill="#7c2d12">9</text>
        <text x="280" y="180" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">${t("先 cdr 两步到 (5 7)，car 拿小盒，再 cdr→car 抓到 7！", "cdr twice to (5 7), car opens it, then cdr→car grabs 7!")}</text>
      </svg>`;

    case "huffman-tree":
      return `<svg viewBox="0 0 560 220" class="concept-svg" role="img" aria-label="${t("霍夫曼解码地图树", "Huffman secret decoder tree")}">
        <rect x="6" y="6" width="548" height="208" rx="18" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>
        <text x="280" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">${t("解码寻宝树：0 往左拐，1 往右拐；碰到字母就记下来并回到树顶！", "Secret Tree: 0 goes LEFT, 1 goes RIGHT. Hit a letter → write it &amp; restart at top!")}</text>
        <circle cx="240" cy="58" r="16" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>
        <text x="240" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#713f12">${t("起点", "TOP")}</text>
        <line x1="227" y1="68" x2="128" y2="112" stroke="#16a34a" stroke-width="3"/>
        <text x="164" y="84" font-size="14" font-weight="800" fill="#15803d">0</text>
        <rect x="92" y="112" width="72" height="36" rx="10" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/>
        <text x="128" y="136" text-anchor="middle" font-size="17" font-weight="800" fill="#14532d">A (0)</text>
        <line x1="253" y1="68" x2="344" y2="104" stroke="#0284c7" stroke-width="3"/>
        <text x="310" y="82" font-size="14" font-weight="800" fill="#0369a1">1</text>
        <circle cx="350" cy="112" r="13" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <line x1="338" y1="120" x2="262" y2="154" stroke="#16a34a" stroke-width="3"/>
        <text x="290" y="136" font-size="14" font-weight="800" fill="#15803d">0</text>
        <rect x="218" y="156" width="84" height="36" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
        <text x="260" y="180" text-anchor="middle" font-size="16" font-weight="800" fill="#0c4a6e">B (10)</text>
        <line x1="362" y1="120" x2="430" y2="146" stroke="#0284c7" stroke-width="3"/>
        <text x="406" y="130" font-size="14" font-weight="800" fill="#0369a1">1</text>
        <circle cx="436" cy="150" r="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
        <line x1="425" y1="158" x2="380" y2="178" stroke="#16a34a" stroke-width="2.5"/>
        <text x="394" y="168" font-size="13" font-weight="800" fill="#15803d">0</text>
        <rect x="330" y="176" width="86" height="30" rx="9" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
        <text x="373" y="196" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">D (110)</text>
        <line x1="447" y1="158" x2="486" y2="178" stroke="#0284c7" stroke-width="2.5"/>
        <text x="476" y="168" font-size="13" font-weight="800" fill="#0369a1">1</text>
        <rect x="444" y="176" width="90" height="30" rx="9" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2"/>
        <text x="489" y="196" text-anchor="middle" font-size="14" font-weight="800" fill="#4c1d95">C (111)</text>
      </svg>`;

    case "piggy-bank":
      return `<svg viewBox="0 0 560 190" class="concept-svg" role="img" aria-label="${t("带记忆的魔法存钱罐", "Piggy banks with private memory")}">
        <rect x="6" y="6" width="548" height="178" rx="18" fill="#fdf2f8" stroke="#f9a8d4" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#9d174d">${t("闭包 + set! = 每个存钱罐都有自己的小账本，互不干扰！", "Closure + set! = Each piggy bank keeps its own private coin count!")}</text>
        <rect x="38" y="52" width="222" height="112" rx="16" fill="#fff" stroke="#ec4899" stroke-width="2.5"/>
        <text x="149" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#be185d">${t("存钱罐 a", "Piggy Bank a")}</text>
        <text x="149" y="106" text-anchor="middle" font-size="16" font-family="monospace" font-weight="700" fill="#831843">n: 5 → 15 → 25</text>
        <text x="149" y="140" text-anchor="middle" font-size="12" fill="#9d174d">(a 10) → 15, (a 10) → 25</text>
        <rect x="300" y="52" width="222" height="112" rx="16" fill="#fff" stroke="#0ea5e9" stroke-width="2.5"/>
        <text x="411" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#0369a1">${t("存钱罐 b", "Piggy Bank b")}</text>
        <text x="411" y="106" text-anchor="middle" font-size="16" font-family="monospace" font-weight="700" fill="#0c4a6e">n: 1 → 3</text>
        <text x="411" y="140" text-anchor="middle" font-size="12" fill="#0369a1">(b 2) → 3 (${t("不受 a 影响", "separate from a")})</text>
      </svg>`;

    case "stream-river":
      return `<svg viewBox="0 0 560 185" class="concept-svg" role="img" aria-label="${t("无限魔法小河", "Lazy magic number stream")}">
        <rect x="6" y="6" width="548" height="173" rx="18" fill="#ecfeff" stroke="#67e8f9" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#155e75">${t("流 = 现点现做的魔法小河：只算眼前的第一项，后面的用到才算！", "Stream = A magic river: compute only the front item, delay the rest until needed!")}</text>
        <circle cx="80" cy="104" r="26" fill="#a5f3fc" stroke="#0891b2" stroke-width="2.5"/>
        <text x="80" y="111" text-anchor="middle" font-size="20" font-weight="800" fill="#164e63">1</text>
        <path d="M110 104 L142 104" stroke="#0891b2" stroke-width="3"/>
        <circle cx="172" cy="104" r="26" fill="#a5f3fc" stroke="#0891b2" stroke-width="2.5"/>
        <text x="172" y="111" text-anchor="middle" font-size="20" font-weight="800" fill="#164e63">2</text>
        <path d="M202 104 L234 104" stroke="#0891b2" stroke-width="3"/>
        <circle cx="264" cy="104" r="26" fill="#a5f3fc" stroke="#0891b2" stroke-width="2.5"/>
        <text x="264" y="111" text-anchor="middle" font-size="20" font-weight="800" fill="#164e63">4</text>
        <path d="M294 104 L326 104" stroke="#0891b2" stroke-width="3"/>
        <circle cx="356" cy="104" r="26" fill="#a5f3fc" stroke="#0891b2" stroke-width="2.5"/>
        <text x="356" y="111" text-anchor="middle" font-size="20" font-weight="800" fill="#164e63">8</text>
        <path d="M386 104 L416 104" stroke="#0891b2" stroke-width="3" stroke-dasharray="5 5"/>
        <rect x="424" y="76" width="110" height="56" rx="14" fill="#cffafe" stroke="#0e7490" stroke-width="2" stroke-dasharray="5 4"/>
        <text x="479" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="#155e75">${t("沉睡中…", "Sleeping…")}</text>
        <text x="479" y="120" text-anchor="middle" font-size="11" fill="#0e7490">16, 32, …</text>
      </svg>`;

    case "logic-floors":
      return `<svg viewBox="0 0 560 190" class="concept-svg" role="img" aria-label="${t("五层楼侦探谜题", "Five-floor logic puzzle")}">
        <rect x="6" y="6" width="548" height="178" rx="18" fill="#eef2ff" stroke="#a5b4fc" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#3730a3">${t("逻辑侦探：用线索把不可能的楼层一个个划掉！", "Logic Detective: cross out impossible floors clue by clue!")}</text>
        <rect x="44" y="48" width="166" height="118" rx="12" fill="#fff" stroke="#4f46e5" stroke-width="2.5"/>
        <text x="127" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">5F · ${t("不住 Baker/Fletcher", "No Baker/Fletcher")}</text>
        <line x1="56" y1="76" x2="198" y2="76" stroke="#c7d2fe"/>
        <text x="127" y="92" text-anchor="middle" font-size="12" fill="#4338ca">4F</text>
        <line x1="56" y1="99" x2="198" y2="99" stroke="#c7d2fe"/>
        <text x="127" y="115" text-anchor="middle" font-size="12" fill="#4338ca">3F · Miller &gt; Cooper</text>
        <line x1="56" y1="122" x2="198" y2="122" stroke="#c7d2fe"/>
        <text x="127" y="138" text-anchor="middle" font-size="12" fill="#4338ca">2F</text>
        <line x1="56" y1="145" x2="198" y2="145" stroke="#c7d2fe"/>
        <text x="127" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">1F · ${t("不住 Cooper/Fletcher", "No Cooper/Fletcher")}</text>
        <rect x="236" y="54" width="290" height="106" rx="14" fill="#e0e7ff" stroke="#6366f1" stroke-width="2"/>
        <text x="381" y="82" text-anchor="middle" font-size="14" font-weight="800" fill="#312e81">${t("先定 Fletcher（只能住 2, 3, 4 楼）", "Start with Fletcher (only 2, 3, or 4)")}</text>
        <text x="381" y="110" text-anchor="middle" font-size="13" fill="#3730a3">${t("再选不紧挨他的 Cooper", "Pick Cooper (not next to Fletcher)")}</text>
        <text x="381" y="138" text-anchor="middle" font-size="13" fill="#3730a3">${t("最后给 Miller 找更高的楼层！", "Then place Miller above Cooper!")}</text>
      </svg>`;

    case "register-robot":
      return `<svg viewBox="0 0 560 190" class="concept-svg" role="img" aria-label="${t("寄存器小机器人", "Register robot")}">
        <rect x="6" y="6" width="548" height="178" rx="18" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">${t("寄存器机器 = 拿着两块小黑板按步骤循环的小机器人！", "Register Machine = A little robot updating two chalkboards step by step!")}</text>
        <rect x="40" y="54" width="150" height="96" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
        <text x="115" y="80" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">product (${t("积", "product")})</text>
        <text x="115" y="118" text-anchor="middle" font-size="22" font-family="monospace" font-weight="800" fill="#78350f">1 → 2 → 6</text>
        <rect x="210" y="54" width="150" height="96" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
        <text x="285" y="80" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">counter (${t("计数", "counter")})</text>
        <text x="285" y="118" text-anchor="middle" font-size="22" font-family="monospace" font-weight="800" fill="#0c4a6e">1 → 2 → 3</text>
        <rect x="380" y="54" width="144" height="96" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
        <text x="452" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">${t("超过 n 就停！", "Stop if &gt; n!")}</text>
        <text x="452" y="116" text-anchor="middle" font-size="13" font-family="monospace" font-weight="700" fill="#14532d">(&gt; counter n)</text>
      </svg>`;

    case "duel-shield":
      return `<svg viewBox="0 0 560 175" class="concept-svg" role="img" aria-label="${t("守护兽决斗节奏图", "Guardian duel rhythm")}">
        <rect x="6" y="6" width="548" height="163" rx="18" fill="#fff8eb" stroke="#f5b864" stroke-width="2"/>
        <text x="280" y="29" text-anchor="middle" font-size="14" font-weight="700" fill="#9a3412">${t("决斗秘籍：正数攻击 (+12)，负数护盾 (-12 还能反弹 6 点伤害！)", "Duel Secret: Positive attacks (+12), Negative shields (-12 blocks &amp; reflects 6!)")}</text>
        <rect x="30" y="48" width="152" height="98" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <text x="106" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">${t("第 1 回合", "Round 1")}</text>
        <text x="106" y="98" text-anchor="middle" font-size="12" fill="#0c4a6e">${t("轻击 → 返回 12", "Light hit → cast 12")}</text>
        <text x="106" y="126" text-anchor="middle" font-size="14" font-weight="800" fill="#0284c7">⚡ +12</text>
        <rect x="204" y="48" width="152" height="98" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <text x="280" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">${t("第 2 回合", "Round 2")}</text>
        <text x="280" y="98" text-anchor="middle" font-size="12" fill="#0c4a6e">${t("轻击 → 返回 12", "Light hit → cast 12")}</text>
        <text x="280" y="126" text-anchor="middle" font-size="14" font-weight="800" fill="#0284c7">⚡ +12</text>
        <rect x="378" y="48" width="152" height="98" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
        <text x="454" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">${t("第 3 / 6 / 9 回合！", "Round 3 / 6 / 9!")}</text>
        <text x="454" y="98" text-anchor="middle" font-size="12" fill="#78350f">${t("12点重击 → 护盾 -12", "Heavy 12! Shield -12")}</text>
        <text x="454" y="126" text-anchor="middle" font-size="14" font-weight="800" fill="#b45309">🛡 -12</text>
      </svg>`;

    case "pointer-glue":
      return `<svg viewBox="0 0 560 205" class="concept-svg" role="img" aria-label="${t("复制火车 vs 直接粘合火车", "Copying vs gluing list trains")}">
        <rect x="6" y="6" width="548" height="193" rx="18" fill="#fff7f5" stroke="#f5b7aa" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#9a3412">${t("append 复制新火车不改 x；append! 直接把 y 粘在 x 尾巴上！", "append copies a new train (x stays safe); append! GLUES y onto x's tail!")}</text>
        <rect x="24" y="46" width="246" height="138" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
        <text x="147" y="70" text-anchor="middle" font-size="14" font-weight="800" fill="#047857">append (${t("安全复制", "Safe Copy")})</text>
        <text x="147" y="102" text-anchor="middle" font-size="15" font-family="monospace" font-weight="700" fill="#065f46">x: [a] → [b] → ∅</text>
        <text x="147" y="132" text-anchor="middle" font-size="13" font-family="monospace" fill="#047857">(cdr x) → (b)</text>
        <text x="147" y="162" text-anchor="middle" font-size="12" fill="#065f46">${t("原火车 x 丝毫未变！", "Original train x stays untouched!")}</text>
        <rect x="290" y="46" width="246" height="138" rx="14" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
        <text x="413" y="70" text-anchor="middle" font-size="14" font-weight="800" fill="#be123c">append! (${t("原地粘合", "Glued In Place")})</text>
        <text x="413" y="102" text-anchor="middle" font-size="14" font-family="monospace" font-weight="700" fill="#9f1239">x: [a]→[b]→[c]→[d]</text>
        <text x="413" y="132" text-anchor="middle" font-size="13" font-family="monospace" fill="#be123c">(cdr x) → (b c d)</text>
        <text x="413" y="162" text-anchor="middle" font-size="12" fill="#881337">${t("感叹号 ! 表示直接改动了原盒子！", "The ! warns that x itself changed!")}</text>
      </svg>`;

    case "bank-turns":
      return `<svg viewBox="0 0 560 205" class="concept-svg" role="img" aria-label="${t("银行排队顺序", "Bank turn order")}">
        <rect x="6" y="6" width="548" height="193" rx="18" fill="#fefce8" stroke="#facc15" stroke-width="2"/>
        <text x="280" y="29" text-anchor="middle" font-size="14" font-weight="700" fill="#854d0e">${t("初始余额 100：看“取一半 (÷2)”排在第几位，决定最终结果！", "Start $100: WHEN ÷2 happens decides which of 4 balances you get!")}</text>
        <rect x="24" y="46" width="122" height="136" rx="12" fill="#fff" stroke="#eab308" stroke-width="2"/>
        <text x="85" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#a16207">${t("+10 → ÷2 → -20", "+10 → ÷2 → -20")}</text>
        <text x="85" y="102" text-anchor="middle" font-size="12" fill="#713f12">110 → 55</text>
        <text x="85" y="144" text-anchor="middle" font-size="24" font-weight="800" fill="#b45309">35</text>
        <rect x="155" y="46" width="122" height="136" rx="12" fill="#fff" stroke="#eab308" stroke-width="2"/>
        <text x="216" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#a16207">${t("÷2 最先做", "÷2 First")}</text>
        <text x="216" y="102" text-anchor="middle" font-size="12" fill="#713f12">50 + 10 - 20</text>
        <text x="216" y="144" text-anchor="middle" font-size="24" font-weight="800" fill="#b45309">40</text>
        <rect x="286" y="46" width="122" height="136" rx="12" fill="#fff" stroke="#eab308" stroke-width="2"/>
        <text x="347" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#a16207">${t("÷2 最后做", "÷2 Last")}</text>
        <text x="347" y="102" text-anchor="middle" font-size="12" fill="#713f12">(100+10-20)÷2</text>
        <text x="347" y="144" text-anchor="middle" font-size="24" font-weight="800" fill="#b45309">45</text>
        <rect x="417" y="46" width="122" height="136" rx="12" fill="#fff" stroke="#eab308" stroke-width="2"/>
        <text x="478" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#a16207">${t("-20 → ÷2 → +10", "-20 → ÷2 → +10")}</text>
        <text x="478" y="102" text-anchor="middle" font-size="12" fill="#713f12">80 → 40</text>
        <text x="478" y="144" text-anchor="middle" font-size="24" font-weight="800" fill="#b45309">50</text>
      </svg>`;

    case "lazy-sleep":
      return `<svg viewBox="0 0 560 198" class="concept-svg" role="img" aria-label="${t("沉睡中的懒惰咒语", "Sleeping lazy spells")}">
        <rect x="6" y="6" width="548" height="186" rx="18" fill="#f5f3ff" stroke="#a78bfa" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#5b21b6">${t("懒惰求值：(define w (id (id 10))) 先醒外层，内层睡到读 w 才醒！", "Lazy Magic: (define w (id (id 10))) runs outer id; inner naps until w is read!")}</text>
        <rect x="24" y="48" width="154" height="122" rx="14" fill="#fff" stroke="#7c3aed" stroke-width="2"/>
        <text x="101" y="74" text-anchor="middle" font-size="13" font-weight="800" fill="#4c1d95">${t("1. 定义 w 时", "1. Define w")}</text>
        <text x="101" y="102" text-anchor="middle" font-size="12" fill="#5b21b6">${t("外层 id 运行 1 次", "Outer id runs once")}</text>
        <text x="101" y="128" text-anchor="middle" font-size="12" fill="#6d28d9">${t("内层 (id 10) 沉睡💤", "Inner (id 10) sleeps 💤")}</text>
        <text x="101" y="156" text-anchor="middle" font-size="15" font-weight="800" fill="#4c1d95">count = 1</text>
        <path d="M184 109 L204 109" stroke="#7c3aed" stroke-width="3"/>
        <rect x="208" y="48" width="154" height="122" rx="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
        <text x="285" y="74" text-anchor="middle" font-size="13" font-weight="800" fill="#4c1d95">${t("2. 读取打印 w", "2. Print w")}</text>
        <text x="285" y="102" text-anchor="middle" font-size="12" fill="#5b21b6">${t("叫醒内层 (id 10)！", "Wakes inner (id 10)!")}</text>
        <text x="285" y="128" text-anchor="middle" font-size="12" fill="#6d28d9">${t("得到真正数字", "Returns real value")}</text>
        <text x="285" y="156" text-anchor="middle" font-size="15" font-weight="800" fill="#4c1d95">w = 10</text>
        <path d="M368 109 L388 109" stroke="#7c3aed" stroke-width="3"/>
        <rect x="392" y="48" width="144" height="122" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
        <text x="464" y="74" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">${t("3. 再查 count", "3. Check count")}</text>
        <text x="464" y="108" text-anchor="middle" font-size="12" fill="#14532d">${t("两层都运行过了", "Both id calls ran")}</text>
        <text x="464" y="152" text-anchor="middle" font-size="18" font-weight="800" fill="#15803d">count = 2</text>
      </svg>`;

    case "truth-detective":
      return `<svg viewBox="0 0 560 198" class="concept-svg" role="img" aria-label="${t("两级汇报链大老板图", "Two-level reporting chains")}">
        <rect x="6" y="6" width="548" height="186" rx="18" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#312e81">${t("wheel 规则：数清每一条“员工 → 主管 → Warbucks”的两级路径！", "wheel rule: Count every 2-step chain (worker → middle boss → Warbucks)!")}</text>
        <rect x="30" y="48" width="160" height="32" rx="9" fill="#fff" stroke="#6366f1"/>
        <text x="110" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">Hacker, Fect, Tweakit (3)</text>
        <path d="M196 64 L236 64" stroke="#6366f1" stroke-width="3"/>
        <rect x="240" y="48" width="118" height="32" rx="9" fill="#dbeafe" stroke="#2563eb"/>
        <text x="299" y="69" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">Bitdiddle</text>
        <path d="M362 64 L404 96" stroke="#2563eb" stroke-width="3"/>
        <rect x="30" y="114" width="160" height="32" rx="9" fill="#fff" stroke="#6366f1"/>
        <text x="110" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">Cratchet (1)</text>
        <path d="M196 130 L236 130" stroke="#6366f1" stroke-width="3"/>
        <rect x="240" y="114" width="118" height="32" rx="9" fill="#dbeafe" stroke="#2563eb"/>
        <text x="299" y="135" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">Scrooge</text>
        <path d="M362 130 L404 106" stroke="#2563eb" stroke-width="3"/>
        <rect x="408" y="76" width="126" height="50" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
        <text x="471" y="99" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">Warbucks</text>
        <text x="471" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">3 + 1 = 4!</text>
        <text x="280" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="#3730a3">${t("共 4 条不同路径 → Warbucks 被列出 4 次！", "4 different chains → Warbucks is listed 4 times!")}</text>
      </svg>`;

    case "locker-frames":
      return `<svg viewBox="0 0 560 205" class="concept-svg" role="img" aria-label="${t("多层储物柜环境地图", "Classroom locker environment map")}">
        <rect x="6" y="6" width="548" height="193" rx="18" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="2"/>
        <text x="280" y="29" text-anchor="middle" font-size="14" font-weight="700" fill="#0369a1">${t("词法地址 (层号 d, 格号 i)：从第 0 层第 0 格开始数！", "Locker Address (row d, slot i): start counting from Row 0, Slot 0!")}</text>
        <text x="58" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#0c4a6e">Row 0</text>
        <rect x="98" y="46" width="66" height="34" rx="8" fill="#fff" stroke="#0284c7"/><text x="131" y="68" text-anchor="middle" font-size="14" font-family="monospace">0: y</text>
        <rect x="172" y="46" width="66" height="34" rx="8" fill="#fff" stroke="#0284c7"/><text x="205" y="68" text-anchor="middle" font-size="14" font-family="monospace">1: z</text>
        <text x="58" y="114" text-anchor="middle" font-size="13" font-weight="800" fill="#0c4a6e">Row 1</text>
        <rect x="98" y="92" width="66" height="34" rx="8" fill="#fff" stroke="#0284c7"/><text x="131" y="114" text-anchor="middle" font-size="14" font-family="monospace">0: a</text>
        <rect x="172" y="92" width="66" height="34" rx="8" fill="#fff" stroke="#0284c7"/><text x="205" y="114" text-anchor="middle" font-size="14" font-family="monospace">1: b</text>
        <rect x="246" y="92" width="66" height="34" rx="8" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/><text x="279" y="114" text-anchor="middle" font-size="14" font-family="monospace" font-weight="800" fill="#14532d">2: c ★</text>
        <rect x="320" y="92" width="66" height="34" rx="8" fill="#fff" stroke="#0284c7"/><text x="353" y="114" text-anchor="middle" font-size="14" font-family="monospace">3: d</text>
        <rect x="394" y="92" width="66" height="34" rx="8" fill="#fff" stroke="#0284c7"/><text x="427" y="114" text-anchor="middle" font-size="14" font-family="monospace">4: e</text>
        <text x="58" y="160" text-anchor="middle" font-size="13" font-weight="800" fill="#0c4a6e">Row 2</text>
        <rect x="98" y="138" width="66" height="34" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><text x="131" y="160" text-anchor="middle" font-size="14" font-family="monospace" font-weight="800" fill="#92400e">0: x ★</text>
        <rect x="172" y="138" width="66" height="34" rx="8" fill="#fff" stroke="#0284c7"/><text x="205" y="160" text-anchor="middle" font-size="14" font-family="monospace">1: y</text>
        <text x="395" y="159" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">c → (1 2) · x → (2 0) · w → not-found</text>
      </svg>`;

    case "stack-plates":
      return `<svg viewBox="0 0 560 195" class="concept-svg" role="img" aria-label="${t("托盘叠栈工作原理", "Cafeteria tray stack")}">
        <rect x="6" y="6" width="548" height="183" rx="18" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">${t("栈 = 叠餐盘！递归每进一层就压盘子 (save)，尾递归循环只用固定高度！", "Stack = Cafeteria Trays! Recursion piles trays up; tail loops reuse the same height!")}</text>
        <rect x="34" y="50" width="234" height="122" rx="14" fill="#fff1f2" stroke="#f43f5e" stroke-width="2"/>
        <text x="151" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#be123c">${t("递归：越叠越高", "Recursion: Stack Grows")}</text>
        <rect x="86" y="84" width="130" height="18" rx="6" fill="#fecdd3" stroke="#e11d48"/>
        <text x="151" y="97" text-anchor="middle" font-size="11" font-family="monospace" fill="#881337">save n=2, continue</text>
        <rect x="86" y="106" width="130" height="18" rx="6" fill="#fecdd3" stroke="#e11d48"/>
        <text x="151" y="119" text-anchor="middle" font-size="11" font-family="monospace" fill="#881337">save n=3, continue</text>
        <rect x="86" y="128" width="130" height="18" rx="6" fill="#fecdd3" stroke="#e11d48"/>
        <text x="151" y="141" text-anchor="middle" font-size="11" font-family="monospace" fill="#881337">save n=4, continue</text>
        <text x="151" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">${t("高度随 n 增长！", "Height grows with n!")}</text>
        <rect x="292" y="50" width="234" height="122" rx="14" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
        <text x="409" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">${t("尾递归迭代：固定高度！", "Tail Loop: Flat Height!")}</text>
        <rect x="344" y="118" width="130" height="24" rx="6" fill="#a7f3d0" stroke="#059669"/>
        <text x="409" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">${t("最大栈深始终 = 10", "Max depth stays 10!")}</text>
        <text x="409" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">${t("算完就扔掉旧盘子！", "Reuses the same slot!")}</text>
      </svg>`;

    default:
      return renderDiagramBody("spell-machine", t);
  }
}
