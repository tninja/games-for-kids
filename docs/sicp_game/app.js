"use strict";(()=>{var oe=[0,3,5];function De(t){let e=t?.current;return{current:typeof e=="number"&&Number.isInteger(e)&&e>=0&&e<8?e:0,levels:Array.from({length:8},(i,r)=>{let s=t?.levels?.[r];return typeof s=="number"&&Number.isInteger(s)&&s>=0&&s<=3?s:0})}}function We(t){let e=t.current;for(let i=1;i<=8;i++){let r=(e+i)%8;if(t.levels[r]<3)return r}return-1}function Wt(t){return t==="Unbound name: _"?"gapError":t.startsWith("Unbound name:")?"definition":t.includes("argument")?"arityError":t==="Division by zero"?"zeroError":t==="Expected a procedure"?"callError":t==="Expected a number"?"typeError":t==="Missing expression"?"emptyError":t.includes("Unexpected token")||t==="Expected )"?"parenError":t==="Step limit"||t.includes("stack")?"limit":"syntax"}async function ct(t,e,i,r){if(e<2){let l=e===0,a=await r(l?t.demo:t.practice.replace("_",i)),c=!a.error&&a.value===(l?i:t.goal);return{ok:c,actual:a.error??a.value,message:l?"why":c?"correct":"explain"}}if(!i.trim())return{ok:!1,actual:"",message:"emptyError"};let s="";for(let[l,[a,c,h]]of t.cases.entries()){let m=t.call?"("+a+" "+c+")":a+" = "+c,f=[t.setup,t.call?"":"(define "+a+" "+c+")",i,t.call?m:t.suffix].filter(Boolean).join(`
`),u=await r(f);if(s=u.value,u.error||s!==String(h))return{ok:!1,actual:u.error??s,message:u.error?Wt(u.error):l?"constantError":"needValue",input:m,expected:String(h)}}return{ok:!0,actual:s,message:"crystal"}}function Gt(t,e){let i=t.find(s=>s.id===e).reading,r=[];for(let s of i.matchAll(/^( {5}| {10})\(define ([^\s()]+|\([^\s()]+)/gm)){let l=s[2].replace("(","");if(l.includes("<")||["the-global-environment","append"].includes(l))continue;if(l==="input-prompt")break;let a=s.index+s[1].length,c=0,h=!1,m=!1;for(let f=a;f<i.length;f++){let u=i[f];if(u===`
`&&(m=!1),!m&&(u==='"'&&(h=!h),!h&&(u===";"&&(m=!0),u==="("&&c++,u===")"&&--c===0))){r.push(i.slice(a,f+1).replace(new RegExp("^"+s[1],"gm"),""));break}}}return r.join(`

`)}function dt(t){let e=(...r)=>r.map(s=>"; SICP "+s+`
`+Gt(t,s)).join(`

`),i=["+","-","*","/","=","<",">","display","pair?","eq?"].map(r=>"(list '"+r+" "+r+")").join(`
        `);return{evaluator:`(define apply-in-underlying-scheme apply)
`+e("4.1.1","4.1.2","4.1.3","4.1.4").replace("<MORE PRIMITIVES>",i)+`
(define global (setup-environment))
(eval '(begin
         (define (square x)
           (* x x))
         (square 9))
      global)`,machine:`(define (tagged-list? x tag)
  (and (pair? x) (eq? (car x) tag)))
`+e("5.2.1","5.2.2","5.2.3")+`
(define counter
  (make-machine '(x) (list (list '+ +) (list '= =))
    '((assign x (const 0))
      loop (test (op =) (reg x) (const 7))
      (branch (label end))
      (assign x (op +) (reg x) (const 1))
      (goto (label loop)) end)))
(start counter)
(get-register-contents counter 'x)`,compiler:e("4.1.2","5.5.1","5.5.2","5.5.3","5.5.4")+`
(statements (compile '(lambda (x) (+ x 1)) 'val 'next))`}}function ft(t,e,i,r){let s=(i?t.exercises:t.chapters)[e];return r(s).replace(/\[\[(images\/\d+\.jpg)\]\]/g,(l,a)=>'<img src="data:image/jpeg;base64,'+t.figures[a]+'" loading="lazy" alt="'+a+'">')}function Vt(t,e){return e[t]}function se(t,e){return ht(t,(s,l)=>Vt(e,[s,l])).replace("<svg ",'<svg font-family="system-ui, -apple-system, PingFang SC, sans-serif" ')}function ht(t,e){switch(t){case"prefix-cauldron":return`<svg viewBox="0 0 560 190" class="concept-svg" role="img" aria-label="${e("\u524D\u7F00\u8868\u8FBE\u5F0F\u9B54\u6CD5\u9505","Prefix spell cauldron")}">
        <rect x="6" y="6" width="548" height="178" rx="18" fill="#fff9eb" stroke="#e4c68e" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#7c4a1d">${e("\u89C4\u5219\uFF1A\u52A8\u8BCD\u653E\u6700\u524D\u9762\uFF0C\u5148\u7B97\u91CC\u9762\u7684\u5C0F\u62EC\u53F7\uFF01","Rule: Put the action FIRST, solve inner ( ) first!")}</text>
        <rect x="24" y="48" width="210" height="114" rx="14" fill="#eef8f6" stroke="#62a89e" stroke-width="2"/>
        <text x="129" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#1d655f">${e("1. \u5148\u7B97\u91CC\u5C42\u5C0F\u9505","1. Inner Cauldron First")}</text>
        <rect x="52" y="84" width="154" height="38" rx="10" fill="#1f3b52"/>
        <text x="129" y="108" text-anchor="middle" font-size="18" font-family="monospace" font-weight="700" fill="#ffd97d">(* 2 4)</text>
        <text x="129" y="146" text-anchor="middle" font-size="15" font-weight="700" fill="#1d655f">2 \xD7 4 = 8</text>
        <path d="M242 105 L292 105" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
        <polygon points="292,98 308,105 292,112" fill="#d97706"/>
        <rect x="316" y="48" width="220" height="114" rx="14" fill="#fef3d8" stroke="#e09f3e" stroke-width="2"/>
        <text x="426" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#8a4b08">${e("2. \u628A 8 \u653E\u56DE\u5916\u5C42\u5927\u9505","2. Drop 8 into Outer Cauldron")}</text>
        <rect x="344" y="84" width="164" height="38" rx="10" fill="#1f3b52"/>
        <text x="426" y="108" text-anchor="middle" font-size="18" font-family="monospace" font-weight="700" fill="#9bf6ff">(+ 1 8)</text>
        <text x="426" y="146" text-anchor="middle" font-size="15" font-weight="700" fill="#8a4b08">${e("\u7ED3\u679C = 9 \u2728","Result = 9 \u2728")}</text>
      </svg>`;case"name-tag":return`<svg viewBox="0 0 560 185" class="concept-svg" role="img" aria-label="${e("\u547D\u540D\u9B54\u6CD5\u7F50","Labeled magic jar")}">
        <rect x="6" y="6" width="548" height="173" rx="18" fill="#f4fbff" stroke="#9ecae8" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1b4965">${e("define = \u7ED9\u5B9D\u7269\u8D34\u4E0A\u540D\u5B57\u6807\u7B7E\uFF0C\u4EE5\u540E\u76F4\u63A5\u53EB\u540D\u5B57\uFF01","define = Stick a name label on a jar, then reuse the name!")}</text>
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
        <text x="487" y="136" text-anchor="middle" font-size="18" font-weight="800" fill="#1b4332">\u2192 6</text>
      </svg>`;case"spell-machine":return`<svg viewBox="0 0 560 195" class="concept-svg" role="img" aria-label="${e("\u9B54\u6CD5\u52A0\u5DE5\u673A","Magic spell machine")}">
        <rect x="6" y="6" width="548" height="183" rx="18" fill="#fff9f0" stroke="#e6be8a" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#7c3f1c">${e("\u8FC7\u7A0B = \u4E00\u53F0\u9B54\u6CD5\u52A0\u5DE5\u673A\uFF1A\u4E22\u8FDB\u8F93\u5165 x\uFF0C\u7167\u98DF\u8C31\u5410\u51FA\u7ED3\u679C\uFF01","Procedure = A Magic Machine: drop input x in, get the result out!")}</text>
        <rect x="26" y="74" width="96" height="58" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
        <text x="74" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">${e("\u8F93\u5165 x","Input x")}</text>
        <text x="74" y="121" text-anchor="middle" font-size="22" font-weight="800" fill="#0c4a6e">5</text>
        <path d="M128 103 L166 103" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
        <polygon points="166,96 180,103 166,110" fill="#0284c7"/>
        <rect x="184" y="48" width="192" height="114" rx="18" fill="#1d5c57" stroke="#f4b942" stroke-width="3"/>
        <text x="280" y="74" text-anchor="middle" font-size="15" font-family="monospace" font-weight="700" fill="#ffe082">square</text>
        <rect x="206" y="86" width="148" height="36" rx="9" fill="#103835"/>
        <text x="280" y="109" text-anchor="middle" font-size="16" font-family="monospace" font-weight="700" fill="#fff">(* x x)</text>
        <text x="280" y="146" text-anchor="middle" font-size="13" fill="#c7f5e8">${e("\u628A x \u6362\u6210 5 \u2192 (* 5 5)","Put 5 in x \u2192 (* 5 5)")}</text>
        <path d="M382 103 L420 103" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
        <polygon points="420,96 434,103 420,110" fill="#16a34a"/>
        <rect x="438" y="74" width="96" height="58" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
        <text x="486" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">${e("\u8F93\u51FA","Output")}</text>
        <text x="486" y="121" text-anchor="middle" font-size="22" font-weight="800" fill="#14532d">25</text>
      </svg>`;case"gate-fork":return`<svg viewBox="0 0 560 205" class="concept-svg" role="img" aria-label="${e("\u5C94\u8DEF\u53E3\u5B88\u95E8\u4EBA if","Fork in the road if")}">
        <rect x="6" y="6" width="548" height="193" rx="18" fill="#f6fbf6" stroke="#9ac9a8" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1f5c3a">${e("if \u5B88\u95E8\u4EBA\u53EA\u8D70\u9009\u4E2D\u7684\u90A3\u6761\u8DEF\uFF0C\u53E6\u4E00\u6761\u8DEF\u6839\u672C\u4E0D\u4F1A\u8FD0\u884C\uFF01","Gatekeeper if ONLY walks the chosen road \u2014 the other road stays asleep!")}</text>
        <rect x="178" y="44" width="204" height="44" rx="14" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>
        <text x="280" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">${e("1. \u68C0\u67E5\u95EE\u9898","1. Ask the Question")}</text>
        <text x="280" y="81" text-anchor="middle" font-size="15" font-family="monospace" font-weight="700" fill="#422006">(= n 0) ?</text>
        <path d="M228 88 L154 126" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M332 88 L406 126" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round"/>
        <text x="164" y="108" font-size="12" font-weight="800" fill="#15803d">${e("\u662F\u7684 (#t)","YES (#t)")}</text>
        <text x="368" y="108" font-size="12" font-weight="800" fill="#b91c1c">${e("\u4E0D\u662F (#f)","NO (#f)")}</text>
        <rect x="34" y="128" width="220" height="56" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
        <text x="144" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">${e("2. \u6210\u7ACB\u65F6\u8D70\u8FD9\u91CC","2. True Branch")}</text>
        <text x="144" y="172" text-anchor="middle" font-size="15" font-family="monospace" font-weight="700" fill="#14532d">7</text>
        <rect x="306" y="128" width="220" height="56" rx="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
        <text x="416" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">${e("3. \u4E0D\u6210\u7ACB\u65F6\u8D70\u8FD9\u91CC","3. False Branch")}</text>
        <text x="416" y="172" text-anchor="middle" font-size="15" font-family="monospace" font-weight="700" fill="#7f1d1d">(/ 12 n)</text>
      </svg>`;case"order-boxes":return`<svg viewBox="0 0 560 205" class="concept-svg" role="img" aria-label="${e("\u5FC3\u6025\u5DEB\u5E08\u4E0E\u7701\u529B\u5DEB\u5E08","Eager vs Lazy wizard")}">
        <rect x="6" y="6" width="548" height="193" rx="18" fill="#fdf8ff" stroke="#c8b3e6" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#581c87">${e("(test 0 (p)) \u2014\u2014 (p) \u662F\u4E2A\u6C38\u8FDC\u6253\u4E0D\u5F00\u7684\u65E0\u9650\u5957\u5A03\u76D2\uFF01","(test 0 (p)) \u2014 (p) is an endless trap box that never stops opening!")}</text>
        <rect x="22" y="46" width="250" height="138" rx="14" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
        <text x="147" y="70" text-anchor="middle" font-size="14" font-weight="800" fill="#be123c">${e("\u5E94\u7528\u5E8F\uFF1A\u5FC3\u6025\u5DEB\u5E08","Applicative: Eager Wizard")}</text>
        <text x="147" y="94" text-anchor="middle" font-size="12" fill="#881337">${e("\u8FDB\u95E8\u524D\u5148\u628A\u6240\u6709\u76D2\u5B50\u90FD\u62C6\u5F00\uFF1A","Opens EVERY box before entering:")}</text>
        <rect x="46" y="106" width="76" height="32" rx="8" fill="#dcfce7" stroke="#16a34a"/>
        <text x="84" y="127" text-anchor="middle" font-size="13" font-family="monospace" font-weight="700" fill="#14532d">x = 0 \u2713</text>
        <rect x="136" y="106" width="112" height="32" rx="8" fill="#fecdd3" stroke="#e11d48"/>
        <text x="192" y="127" text-anchor="middle" font-size="13" font-family="monospace" font-weight="700" fill="#881337">(p)\u2192(p)\u2192\u221E</text>
        <text x="147" y="168" text-anchor="middle" font-size="13" font-weight="800" fill="#be123c">${e("\u5361\u5728 (p) \u91CC\u51FA\u4E0D\u6765 \u2192 loop!","Stuck forever in (p) \u2192 loop!")}</text>
        <rect x="288" y="46" width="250" height="138" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
        <text x="413" y="70" text-anchor="middle" font-size="14" font-weight="800" fill="#047857">${e("\u6B63\u5219\u5E8F\uFF1A\u7701\u529B\u5DEB\u5E08","Normal: Lazy Wizard")}</text>
        <text x="413" y="94" text-anchor="middle" font-size="12" fill="#065f46">${e("\u5148\u628A\u76D2\u5B50\u539F\u6837\u5E26\u8FDB\u53BB\uFF0C\u7528\u5230\u624D\u62C6\uFF1A","Waits until a box is actually needed:")}</text>
        <rect x="312" y="106" width="202" height="32" rx="8" fill="#d1fae5" stroke="#059669"/>
        <text x="413" y="127" text-anchor="middle" font-size="13" font-family="monospace" font-weight="700" fill="#064e3b">(if (= 0 0) 0 (p))</text>
        <text x="413" y="168" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">${e("0=0 \u6210\u7ACB\uFF0C\u76F4\u63A5\u8FD4\u56DE 0\uFF01","0=0 is true! Skips (p) \u2192 0!")}</text>
      </svg>`;case"newton-square":return`<svg viewBox="0 0 560 195" class="concept-svg" role="img" aria-label="${e("\u731C\u6B63\u65B9\u5F62\u8FB9\u957F","Guessing a square tile side")}">
        <rect x="6" y="6" width="548" height="183" rx="18" fill="#fffbeb" stroke="#e5c07b" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e">${e("\u9762\u79EF 16 \u7684\u6B63\u65B9\u5F62\u74F7\u7816\uFF1A\u731C\u592A\u5C0F\u5C31\u548C\u642D\u6863\u53D6\u5E73\u5747\uFF01","Area 16 tile: average your guess g with its partner 16 \xF7 g!")}</text>
        <rect x="38" y="54" width="32" height="92" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
        <text x="54" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">2 \xD7 8</text>
        <text x="116" y="96" text-anchor="middle" font-size="12" fill="#78350f">${e("\u731C 2 \u592A\u7A84","Guess 2: too thin")}</text>
        <text x="116" y="114" text-anchor="middle" font-size="12" font-family="monospace" fill="#92400e">(2 + 8) \xF7 2</text>
        <path d="M168 102 L202 102" stroke="#d97706" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="202,96 214,102 202,108" fill="#d97706"/>
        <rect x="224" y="64" width="76" height="62" rx="6" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>
        <text x="262" y="100" text-anchor="middle" font-size="13" font-weight="800" fill="#9a3412">5 \xD7 3.2</text>
        <text x="262" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">${e("\u66F4\u50CF\u6B63\u65B9\u5F62\uFF01","Closer!")}</text>
        <path d="M312 102 L346 102" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="346,96 358,102 346,108" fill="#16a34a"/>
        <rect x="372" y="60" width="78" height="78" rx="8" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/>
        <text x="411" y="104" text-anchor="middle" font-size="15" font-weight="800" fill="#14532d">4 \xD7 4</text>
        <text x="411" y="164" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">${e("\u5B8C\u7F8E\u6B63\u65B9\u5F62\uFF01","Exact square!")}</text>
        <text x="498" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">${e("\u4E00\u6B65\u6B65","Step by step")}</text>
        <text x="498" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">${e("\u8D8A\u731C\u8D8A\u51C6","gets closer!")}</text>
      </svg>`;case"double-halve":return`<svg viewBox="0 0 560 195" class="concept-svg" role="img" aria-label="${e("\u52A0\u500D\u51CF\u534A\u5FEB\u901F\u4E58\u6CD5","Doubling and halving multiplication")}">
        <rect x="6" y="6" width="548" height="183" rx="18" fill="#f0fdf9" stroke="#7dd3bd" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#115e59">${e("\u5546\u4EBA\u7684\u5C0F\u5999\u62DB\uFF1A\u53F3\u8FB9\u662F\u5076\u6570\u65F6\uFF0C\u5DE6\u8FB9\u7FFB\u500D\u3001\u53F3\u8FB9\u51CF\u534A\uFF0C\u603B\u6570\u4E0D\u53D8\uFF01","Merchant trick: when b is even, double a and halve b \u2014 total stays equal!")}</text>
        <rect x="24" y="54" width="142" height="106" rx="14" fill="#fff" stroke="#14b8a6" stroke-width="2"/>
        <text x="95" y="80" text-anchor="middle" font-size="16" font-family="monospace" font-weight="800" fill="#0f766e">(mul 4 6)</text>
        <text x="95" y="106" text-anchor="middle" font-size="12" fill="#134e4a">${e("6 \u662F\u5076\u6570\uFF01","6 is even!")}</text>
        <text x="95" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#0d9488">${e("4\u7FFB\u500D\u21928\uFF0C6\u51CF\u534A\u21923","4\u21928, 6\u21923")}</text>
        <path d="M174 107 L198 107" stroke="#0f766e" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="198,101 210,107 198,113" fill="#0f766e"/>
        <rect x="214" y="54" width="150" height="106" rx="14" fill="#fff" stroke="#f59e0b" stroke-width="2"/>
        <text x="289" y="80" text-anchor="middle" font-size="16" font-family="monospace" font-weight="800" fill="#b45309">(mul 8 3)</text>
        <text x="289" y="106" text-anchor="middle" font-size="12" fill="#78350f">${e("3 \u662F\u5947\u6570\uFF01","3 is odd!")}</text>
        <text x="289" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">${e("\u5148\u62FF\u51FA\u4E00\u4EFD 8 + (mul 8 2)","Peel 8 + (mul 8 2)")}</text>
        <path d="M372 107 L396 107" stroke="#0f766e" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="396,101 408,107 396,113" fill="#0f766e"/>
        <rect x="412" y="54" width="124" height="106" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
        <text x="474" y="82" text-anchor="middle" font-size="13" font-family="monospace" font-weight="700" fill="#166534">8 + 16</text>
        <text x="474" y="114" text-anchor="middle" font-size="24" font-weight="800" fill="#14532d">= 24</text>
        <text x="474" y="142" text-anchor="middle" font-size="11" fill="#15803d">${e("b=0 \u65F6\u505C\u4E0B\u8FD4\u56DE 0","Stop at b=0 \u2192 0")}</text>
      </svg>`;case"machine-chain":return`<svg viewBox="0 0 560 190" class="concept-svg" role="img" aria-label="${e("\u4E32\u8054\u4E24\u53F0\u9B54\u6CD5\u673A\u5668","Chaining two spell machines")}">
        <rect x="6" y="6" width="548" height="178" rx="18" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#5b21b6">${e("(compose f g) = \u628A\u4E24\u53F0\u673A\u5668\u4E32\u6210\u6D41\u6C34\u7EBF\uFF1A\u5148\u8FC7 g\uFF0C\u518D\u8FC7 f\uFF01","(compose f g) = Hook two machines together: run g FIRST, then f!")}</text>
        <circle cx="58" cy="108" r="28" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
        <text x="58" y="115" text-anchor="middle" font-size="20" font-weight="800" fill="#0c4a6e">6</text>
        <path d="M90 108 L122 108" stroke="#6366f1" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="122,102 134,108 122,114" fill="#6366f1"/>
        <rect x="138" y="66" width="120" height="84" rx="14" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2.5"/>
        <text x="198" y="94" text-anchor="middle" font-size="15" font-weight="800" fill="#4c1d95">${e("\u673A\u5668 g","Machine g")}</text>
        <text x="198" y="120" text-anchor="middle" font-size="14" font-family="monospace" fill="#5b21b6">(+ x 1)</text>
        <text x="198" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">6 \u2192 7</text>
        <path d="M262 108 L296 108" stroke="#6366f1" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="296,102 308,108 296,114" fill="#6366f1"/>
        <rect x="312" y="66" width="120" height="84" rx="14" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/>
        <text x="372" y="94" text-anchor="middle" font-size="15" font-weight="800" fill="#92400e">${e("\u673A\u5668 f","Machine f")}</text>
        <text x="372" y="120" text-anchor="middle" font-size="14" font-family="monospace" fill="#78350f">(* x x)</text>
        <text x="372" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">7 \u2192 49</text>
        <path d="M436 108 L466 108" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="466,102 478,108 466,114" fill="#16a34a"/>
        <circle cx="508" cy="108" r="28" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
        <text x="508" y="115" text-anchor="middle" font-size="20" font-weight="800" fill="#14532d">49</text>
      </svg>`;case"pair-box":return`<svg viewBox="0 0 560 190" class="concept-svg" role="img" aria-label="${e("\u53CC\u683C\u767E\u5B9D\u7BB1 cons car cdr","Two-pocket treasure box cons car cdr")}">
        <rect x="6" y="6" width="548" height="178" rx="18" fill="#fff8ec" stroke="#e4b97c" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e">${e("cons \u9020\u4E00\u4E2A\u53CC\u683C\u767E\u5B9D\u7BB1\uFF1Acar \u62FF\u5DE6\u683C\uFF0Ccdr \u62FF\u53F3\u683C\uFF01","cons builds a 2-pocket box: car grabs Left, cdr grabs Right!")}</text>
        <rect x="155" y="50" width="250" height="76" rx="14" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
        <line x1="280" y1="50" x2="280" y2="126" stroke="#b45309" stroke-width="3"/>
        <text x="217" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">car (${e("\u5DE6\u683C","Left")})</text>
        <text x="217" y="110" text-anchor="middle" font-size="26" font-weight="800" fill="#1e3a8a">2</text>
        <text x="342" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">cdr (${e("\u53F3\u683C","Right")})</text>
        <text x="342" y="110" text-anchor="middle" font-size="26" font-weight="800" fill="#15803d">9</text>
        <text x="280" y="150" text-anchor="middle" font-size="14" font-family="monospace" font-weight="700" fill="#78350f">(cons 2 9)</text>
        <text x="150" y="172" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">lower-bound \u2192 (car x)</text>
        <text x="410" y="172" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">upper-bound \u2192 (cdr x)</text>
      </svg>`;case"bead-train":return`<svg viewBox="0 0 560 195" class="concept-svg" role="img" aria-label="${e("\u5217\u8868\u5C0F\u706B\u8F66","List bead train")}">
        <rect x="6" y="6" width="548" height="183" rx="18" fill="#f0f9ff" stroke="#7cc4f5" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#0369a1">${e("\u5217\u8868 = \u4E00\u8282\u8282\u8FDE\u8D77\u6765\u7684\u5C0F\u706B\u8F66\uFF1Acar \u662F\u7B2C\u4E00\u8282\u8D27\uFF0Ccdr \u662F\u540E\u9762\u6574\u4E32\u8F66\u53A2\uFF01","List = A linked train: car is the first cargo, cdr is the rest of the train!")}</text>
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
        <text x="387" y="103" text-anchor="middle" font-size="16" font-weight="800" fill="#b45309">\u2205</text>
        <rect x="432" y="68" width="102" height="58" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
        <text x="483" y="95" text-anchor="middle" font-size="14" font-family="monospace" font-weight="700" fill="#334155">'()</text>
        <text x="483" y="114" text-anchor="middle" font-size="11" fill="#475569">${e("\u7A7A\u8F66\u5C3E null?","Empty end")}</text>
        <text x="59" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">car \u2192 23</text>
        <text x="240" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">cdr \u2192 (72 34)</text>
        <text x="388" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">${e("\u6700\u540E\u4E00\u8282\uFF1A(null? (cdr xs))!","Last car: (null? (cdr xs))!")}</text>
      </svg>`;case"map-factory":return`<svg viewBox="0 0 560 190" class="concept-svg" role="img" aria-label="${e("map \u9B54\u6CD5\u4F20\u9001\u5E26","map magic conveyor belt")}">
        <rect x="6" y="6" width="548" height="178" rx="18" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#065f46">${e("map = \u9B54\u6CD5\u4F20\u9001\u5E26\uFF1A\u628A\u540C\u4E00\u53F0\u673A\u5668\u9010\u4E2A\u76D6\u5728\u5217\u8868\u7684\u6BCF\u4E00\u9879\u4E0A\uFF01","map = Magic Conveyor Belt: stamp EVERY item in a list with one machine!")}</text>
        <rect x="26" y="76" width="144" height="52" rx="12" fill="#fff" stroke="#059669" stroke-width="2"/>
        <text x="98" y="108" text-anchor="middle" font-size="17" font-family="monospace" font-weight="800" fill="#064e3b">(1 2 3 4)</text>
        <path d="M174 102 L208 102" stroke="#059669" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="208,96 220,102 208,108" fill="#059669"/>
        <rect x="224" y="54" width="124" height="96" rx="16" fill="#047857" stroke="#facc15" stroke-width="3"/>
        <text x="286" y="84" text-anchor="middle" font-size="15" font-family="monospace" font-weight="800" fill="#fef08a">map</text>
        <text x="286" y="110" text-anchor="middle" font-size="14" font-family="monospace" fill="#fff">square</text>
        <text x="286" y="134" text-anchor="middle" font-size="11" fill="#a7f3d0">${e("\u9010\u4E2A\u5E73\u65B9","square each")}</text>
        <path d="M352 102 L386 102" stroke="#059669" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="386,96 398,102 386,108" fill="#059669"/>
        <rect x="402" y="76" width="134" height="52" rx="12" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.5"/>
        <text x="469" y="108" text-anchor="middle" font-size="17" font-family="monospace" font-weight="800" fill="#854d0e">(1 4 9 16)</text>
      </svg>`;case"nested-boxes":return`<svg viewBox="0 0 560 198" class="concept-svg" role="img" aria-label="${e("\u5957\u5A03\u76D2\u5B50\u91CC\u7684\u5B9D\u85CF","Treasure inside nested boxes")}">
        <rect x="6" y="6" width="548" height="186" rx="18" fill="#fff7ed" stroke="#fdba74" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#9a3412">${e("\u76D2\u5B50\u91CC\u9762\u5957\u76D2\u5B50\uFF1Acdr \u5F80\u53F3\u8DF3\u4E00\u683C\uFF0Ccar \u6253\u5F00\u5F53\u524D\u76D2\u5B50\uFF01","Boxes inside boxes: cdr hops right, car opens the current box!")}</text>
        <rect x="34" y="48" width="492" height="114" rx="16" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>
        <rect x="54" y="76" width="66" height="58" rx="10" fill="#fff" stroke="#f97316" stroke-width="2"/>
        <text x="87" y="112" text-anchor="middle" font-size="22" font-weight="800" fill="#7c2d12">1</text>
        <rect x="136" y="76" width="66" height="58" rx="10" fill="#fff" stroke="#f97316" stroke-width="2"/>
        <text x="169" y="112" text-anchor="middle" font-size="22" font-weight="800" fill="#7c2d12">3</text>
        <rect x="218" y="60" width="186" height="90" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
        <text x="311" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">${e("\u7B2C 3 \u683C\u662F\u4E2A\u5C0F\u76D2\u5B50 (5 7)","3rd slot is a box (5 7)")}</text>
        <rect x="236" y="86" width="62" height="50" rx="8" fill="#fff" stroke="#d97706" stroke-width="2"/>
        <text x="267" y="118" text-anchor="middle" font-size="20" font-weight="800" fill="#78350f">5</text>
        <rect x="320" y="86" width="64" height="50" rx="8" fill="#bbf7d0" stroke="#16a34a" stroke-width="3"/>
        <text x="352" y="119" text-anchor="middle" font-size="22" font-weight="800" fill="#14532d">7 \u2B50</text>
        <rect x="424" y="76" width="80" height="58" rx="10" fill="#fff" stroke="#f97316" stroke-width="2"/>
        <text x="464" y="112" text-anchor="middle" font-size="22" font-weight="800" fill="#7c2d12">9</text>
        <text x="280" y="180" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">${e("\u5148 cdr \u4E24\u6B65\u5230 (5 7)\uFF0Ccar \u62FF\u5C0F\u76D2\uFF0C\u518D cdr\u2192car \u6293\u5230 7\uFF01","cdr twice to (5 7), car opens it, then cdr\u2192car grabs 7!")}</text>
      </svg>`;case"huffman-tree":return`<svg viewBox="0 0 560 220" class="concept-svg" role="img" aria-label="${e("\u970D\u592B\u66FC\u89E3\u7801\u5730\u56FE\u6811","Huffman secret decoder tree")}">
        <rect x="6" y="6" width="548" height="208" rx="18" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>
        <text x="280" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">${e("\u89E3\u7801\u5BFB\u5B9D\u6811\uFF1A0 \u5F80\u5DE6\u62D0\uFF0C1 \u5F80\u53F3\u62D0\uFF1B\u78B0\u5230\u5B57\u6BCD\u5C31\u8BB0\u4E0B\u6765\u5E76\u56DE\u5230\u6811\u9876\uFF01","Secret Tree: 0 goes LEFT, 1 goes RIGHT. Hit a letter \u2192 write it &amp; restart at top!")}</text>
        <circle cx="240" cy="58" r="16" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>
        <text x="240" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#713f12">${e("\u8D77\u70B9","TOP")}</text>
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
      </svg>`;case"piggy-bank":return`<svg viewBox="0 0 560 190" class="concept-svg" role="img" aria-label="${e("\u5E26\u8BB0\u5FC6\u7684\u9B54\u6CD5\u5B58\u94B1\u7F50","Piggy banks with private memory")}">
        <rect x="6" y="6" width="548" height="178" rx="18" fill="#fdf2f8" stroke="#f9a8d4" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#9d174d">${e("\u95ED\u5305 + set! = \u6BCF\u4E2A\u5B58\u94B1\u7F50\u90FD\u6709\u81EA\u5DF1\u7684\u5C0F\u8D26\u672C\uFF0C\u4E92\u4E0D\u5E72\u6270\uFF01","Closure + set! = Each piggy bank keeps its own private coin count!")}</text>
        <rect x="38" y="52" width="222" height="112" rx="16" fill="#fff" stroke="#ec4899" stroke-width="2.5"/>
        <text x="149" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#be185d">${e("\u5B58\u94B1\u7F50 a","Piggy Bank a")}</text>
        <text x="149" y="106" text-anchor="middle" font-size="16" font-family="monospace" font-weight="700" fill="#831843">n: 5 \u2192 15 \u2192 25</text>
        <text x="149" y="140" text-anchor="middle" font-size="12" fill="#9d174d">(a 10) \u2192 15, (a 10) \u2192 25</text>
        <rect x="300" y="52" width="222" height="112" rx="16" fill="#fff" stroke="#0ea5e9" stroke-width="2.5"/>
        <text x="411" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#0369a1">${e("\u5B58\u94B1\u7F50 b","Piggy Bank b")}</text>
        <text x="411" y="106" text-anchor="middle" font-size="16" font-family="monospace" font-weight="700" fill="#0c4a6e">n: 1 \u2192 3</text>
        <text x="411" y="140" text-anchor="middle" font-size="12" fill="#0369a1">(b 2) \u2192 3 (${e("\u4E0D\u53D7 a \u5F71\u54CD","separate from a")})</text>
      </svg>`;case"stream-river":return`<svg viewBox="0 0 560 185" class="concept-svg" role="img" aria-label="${e("\u65E0\u9650\u9B54\u6CD5\u5C0F\u6CB3","Lazy magic number stream")}">
        <rect x="6" y="6" width="548" height="173" rx="18" fill="#ecfeff" stroke="#67e8f9" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#155e75">${e("\u6D41 = \u73B0\u70B9\u73B0\u505A\u7684\u9B54\u6CD5\u5C0F\u6CB3\uFF1A\u53EA\u7B97\u773C\u524D\u7684\u7B2C\u4E00\u9879\uFF0C\u540E\u9762\u7684\u7528\u5230\u624D\u7B97\uFF01","Stream = A magic river: compute only the front item, delay the rest until needed!")}</text>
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
        <text x="479" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="#155e75">${e("\u6C89\u7761\u4E2D\u2026","Sleeping\u2026")}</text>
        <text x="479" y="120" text-anchor="middle" font-size="11" fill="#0e7490">16, 32, \u2026</text>
      </svg>`;case"logic-floors":return`<svg viewBox="0 0 560 190" class="concept-svg" role="img" aria-label="${e("\u4E94\u5C42\u697C\u4FA6\u63A2\u8C1C\u9898","Five-floor logic puzzle")}">
        <rect x="6" y="6" width="548" height="178" rx="18" fill="#eef2ff" stroke="#a5b4fc" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#3730a3">${e("\u903B\u8F91\u4FA6\u63A2\uFF1A\u7528\u7EBF\u7D22\u628A\u4E0D\u53EF\u80FD\u7684\u697C\u5C42\u4E00\u4E2A\u4E2A\u5212\u6389\uFF01","Logic Detective: cross out impossible floors clue by clue!")}</text>
        <rect x="44" y="48" width="166" height="118" rx="12" fill="#fff" stroke="#4f46e5" stroke-width="2.5"/>
        <text x="127" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">5F \xB7 ${e("\u4E0D\u4F4F Baker/Fletcher","No Baker/Fletcher")}</text>
        <line x1="56" y1="76" x2="198" y2="76" stroke="#c7d2fe"/>
        <text x="127" y="92" text-anchor="middle" font-size="12" fill="#4338ca">4F</text>
        <line x1="56" y1="99" x2="198" y2="99" stroke="#c7d2fe"/>
        <text x="127" y="115" text-anchor="middle" font-size="12" fill="#4338ca">3F \xB7 Miller &gt; Cooper</text>
        <line x1="56" y1="122" x2="198" y2="122" stroke="#c7d2fe"/>
        <text x="127" y="138" text-anchor="middle" font-size="12" fill="#4338ca">2F</text>
        <line x1="56" y1="145" x2="198" y2="145" stroke="#c7d2fe"/>
        <text x="127" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">1F \xB7 ${e("\u4E0D\u4F4F Cooper/Fletcher","No Cooper/Fletcher")}</text>
        <rect x="236" y="54" width="290" height="106" rx="14" fill="#e0e7ff" stroke="#6366f1" stroke-width="2"/>
        <text x="381" y="82" text-anchor="middle" font-size="14" font-weight="800" fill="#312e81">${e("\u5148\u5B9A Fletcher\uFF08\u53EA\u80FD\u4F4F 2, 3, 4 \u697C\uFF09","Start with Fletcher (only 2, 3, or 4)")}</text>
        <text x="381" y="110" text-anchor="middle" font-size="13" fill="#3730a3">${e("\u518D\u9009\u4E0D\u7D27\u6328\u4ED6\u7684 Cooper","Pick Cooper (not next to Fletcher)")}</text>
        <text x="381" y="138" text-anchor="middle" font-size="13" fill="#3730a3">${e("\u6700\u540E\u7ED9 Miller \u627E\u66F4\u9AD8\u7684\u697C\u5C42\uFF01","Then place Miller above Cooper!")}</text>
      </svg>`;case"register-robot":return`<svg viewBox="0 0 560 190" class="concept-svg" role="img" aria-label="${e("\u5BC4\u5B58\u5668\u5C0F\u673A\u5668\u4EBA","Register robot")}">
        <rect x="6" y="6" width="548" height="178" rx="18" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">${e("\u5BC4\u5B58\u5668\u673A\u5668 = \u62FF\u7740\u4E24\u5757\u5C0F\u9ED1\u677F\u6309\u6B65\u9AA4\u5FAA\u73AF\u7684\u5C0F\u673A\u5668\u4EBA\uFF01","Register Machine = A little robot updating two chalkboards step by step!")}</text>
        <rect x="40" y="54" width="150" height="96" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
        <text x="115" y="80" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">product (${e("\u79EF","product")})</text>
        <text x="115" y="118" text-anchor="middle" font-size="22" font-family="monospace" font-weight="800" fill="#78350f">1 \u2192 2 \u2192 6</text>
        <rect x="210" y="54" width="150" height="96" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
        <text x="285" y="80" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">counter (${e("\u8BA1\u6570","counter")})</text>
        <text x="285" y="118" text-anchor="middle" font-size="22" font-family="monospace" font-weight="800" fill="#0c4a6e">1 \u2192 2 \u2192 3</text>
        <rect x="380" y="54" width="144" height="96" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
        <text x="452" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">${e("\u8D85\u8FC7 n \u5C31\u505C\uFF01","Stop if &gt; n!")}</text>
        <text x="452" y="116" text-anchor="middle" font-size="13" font-family="monospace" font-weight="700" fill="#14532d">(&gt; counter n)</text>
      </svg>`;case"duel-shield":return`<svg viewBox="0 0 560 175" class="concept-svg" role="img" aria-label="${e("\u5B88\u62A4\u517D\u51B3\u6597\u8282\u594F\u56FE","Guardian duel rhythm")}">
        <rect x="6" y="6" width="548" height="163" rx="18" fill="#fff8eb" stroke="#f5b864" stroke-width="2"/>
        <text x="280" y="29" text-anchor="middle" font-size="14" font-weight="700" fill="#9a3412">${e("\u51B3\u6597\u79D8\u7C4D\uFF1A\u6B63\u6570\u653B\u51FB (+12)\uFF0C\u8D1F\u6570\u62A4\u76FE (-12 \u8FD8\u80FD\u53CD\u5F39 6 \u70B9\u4F24\u5BB3\uFF01)","Duel Secret: Positive attacks (+12), Negative shields (-12 blocks &amp; reflects 6!)")}</text>
        <rect x="30" y="48" width="152" height="98" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <text x="106" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">${e("\u7B2C 1 \u56DE\u5408","Round 1")}</text>
        <text x="106" y="98" text-anchor="middle" font-size="12" fill="#0c4a6e">${e("\u8F7B\u51FB \u2192 \u8FD4\u56DE 12","Light hit \u2192 cast 12")}</text>
        <text x="106" y="126" text-anchor="middle" font-size="14" font-weight="800" fill="#0284c7">\u26A1 +12</text>
        <rect x="204" y="48" width="152" height="98" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <text x="280" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">${e("\u7B2C 2 \u56DE\u5408","Round 2")}</text>
        <text x="280" y="98" text-anchor="middle" font-size="12" fill="#0c4a6e">${e("\u8F7B\u51FB \u2192 \u8FD4\u56DE 12","Light hit \u2192 cast 12")}</text>
        <text x="280" y="126" text-anchor="middle" font-size="14" font-weight="800" fill="#0284c7">\u26A1 +12</text>
        <rect x="378" y="48" width="152" height="98" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
        <text x="454" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">${e("\u7B2C 3 / 6 / 9 \u56DE\u5408\uFF01","Round 3 / 6 / 9!")}</text>
        <text x="454" y="98" text-anchor="middle" font-size="12" fill="#78350f">${e("12\u70B9\u91CD\u51FB \u2192 \u62A4\u76FE -12","Heavy 12! Shield -12")}</text>
        <text x="454" y="126" text-anchor="middle" font-size="14" font-weight="800" fill="#b45309">\u{1F6E1} -12</text>
      </svg>`;case"pointer-glue":return`<svg viewBox="0 0 560 205" class="concept-svg" role="img" aria-label="${e("\u590D\u5236\u706B\u8F66 vs \u76F4\u63A5\u7C98\u5408\u706B\u8F66","Copying vs gluing list trains")}">
        <rect x="6" y="6" width="548" height="193" rx="18" fill="#fff7f5" stroke="#f5b7aa" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#9a3412">${e("append \u590D\u5236\u65B0\u706B\u8F66\u4E0D\u6539 x\uFF1Bappend! \u76F4\u63A5\u628A y \u7C98\u5728 x \u5C3E\u5DF4\u4E0A\uFF01","append copies a new train (x stays safe); append! GLUES y onto x's tail!")}</text>
        <rect x="24" y="46" width="246" height="138" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
        <text x="147" y="70" text-anchor="middle" font-size="14" font-weight="800" fill="#047857">append (${e("\u5B89\u5168\u590D\u5236","Safe Copy")})</text>
        <text x="147" y="102" text-anchor="middle" font-size="15" font-family="monospace" font-weight="700" fill="#065f46">x: [a] \u2192 [b] \u2192 \u2205</text>
        <text x="147" y="132" text-anchor="middle" font-size="13" font-family="monospace" fill="#047857">(cdr x) \u2192 (b)</text>
        <text x="147" y="162" text-anchor="middle" font-size="12" fill="#065f46">${e("\u539F\u706B\u8F66 x \u4E1D\u6BEB\u672A\u53D8\uFF01","Original train x stays untouched!")}</text>
        <rect x="290" y="46" width="246" height="138" rx="14" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
        <text x="413" y="70" text-anchor="middle" font-size="14" font-weight="800" fill="#be123c">append! (${e("\u539F\u5730\u7C98\u5408","Glued In Place")})</text>
        <text x="413" y="102" text-anchor="middle" font-size="14" font-family="monospace" font-weight="700" fill="#9f1239">x: [a]\u2192[b]\u2192[c]\u2192[d]</text>
        <text x="413" y="132" text-anchor="middle" font-size="13" font-family="monospace" fill="#be123c">(cdr x) \u2192 (b c d)</text>
        <text x="413" y="162" text-anchor="middle" font-size="12" fill="#881337">${e("\u611F\u53F9\u53F7 ! \u8868\u793A\u76F4\u63A5\u6539\u52A8\u4E86\u539F\u76D2\u5B50\uFF01","The ! warns that x itself changed!")}</text>
      </svg>`;case"bank-turns":return`<svg viewBox="0 0 560 205" class="concept-svg" role="img" aria-label="${e("\u94F6\u884C\u6392\u961F\u987A\u5E8F","Bank turn order")}">
        <rect x="6" y="6" width="548" height="193" rx="18" fill="#fefce8" stroke="#facc15" stroke-width="2"/>
        <text x="280" y="29" text-anchor="middle" font-size="14" font-weight="700" fill="#854d0e">${e("\u521D\u59CB\u4F59\u989D 100\uFF1A\u770B\u201C\u53D6\u4E00\u534A (\xF72)\u201D\u6392\u5728\u7B2C\u51E0\u4F4D\uFF0C\u51B3\u5B9A\u6700\u7EC8\u7ED3\u679C\uFF01","Start $100: WHEN \xF72 happens decides which of 4 balances you get!")}</text>
        <rect x="24" y="46" width="122" height="136" rx="12" fill="#fff" stroke="#eab308" stroke-width="2"/>
        <text x="85" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#a16207">${e("+10 \u2192 \xF72 \u2192 -20","+10 \u2192 \xF72 \u2192 -20")}</text>
        <text x="85" y="102" text-anchor="middle" font-size="12" fill="#713f12">110 \u2192 55</text>
        <text x="85" y="144" text-anchor="middle" font-size="24" font-weight="800" fill="#b45309">35</text>
        <rect x="155" y="46" width="122" height="136" rx="12" fill="#fff" stroke="#eab308" stroke-width="2"/>
        <text x="216" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#a16207">${e("\xF72 \u6700\u5148\u505A","\xF72 First")}</text>
        <text x="216" y="102" text-anchor="middle" font-size="12" fill="#713f12">50 + 10 - 20</text>
        <text x="216" y="144" text-anchor="middle" font-size="24" font-weight="800" fill="#b45309">40</text>
        <rect x="286" y="46" width="122" height="136" rx="12" fill="#fff" stroke="#eab308" stroke-width="2"/>
        <text x="347" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#a16207">${e("\xF72 \u6700\u540E\u505A","\xF72 Last")}</text>
        <text x="347" y="102" text-anchor="middle" font-size="12" fill="#713f12">(100+10-20)\xF72</text>
        <text x="347" y="144" text-anchor="middle" font-size="24" font-weight="800" fill="#b45309">45</text>
        <rect x="417" y="46" width="122" height="136" rx="12" fill="#fff" stroke="#eab308" stroke-width="2"/>
        <text x="478" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#a16207">${e("-20 \u2192 \xF72 \u2192 +10","-20 \u2192 \xF72 \u2192 +10")}</text>
        <text x="478" y="102" text-anchor="middle" font-size="12" fill="#713f12">80 \u2192 40</text>
        <text x="478" y="144" text-anchor="middle" font-size="24" font-weight="800" fill="#b45309">50</text>
      </svg>`;case"lazy-sleep":return`<svg viewBox="0 0 560 198" class="concept-svg" role="img" aria-label="${e("\u6C89\u7761\u4E2D\u7684\u61D2\u60F0\u5492\u8BED","Sleeping lazy spells")}">
        <rect x="6" y="6" width="548" height="186" rx="18" fill="#f5f3ff" stroke="#a78bfa" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#5b21b6">${e("\u61D2\u60F0\u6C42\u503C\uFF1A(define w (id (id 10))) \u5148\u9192\u5916\u5C42\uFF0C\u5185\u5C42\u7761\u5230\u8BFB w \u624D\u9192\uFF01","Lazy Magic: (define w (id (id 10))) runs outer id; inner naps until w is read!")}</text>
        <rect x="24" y="48" width="154" height="122" rx="14" fill="#fff" stroke="#7c3aed" stroke-width="2"/>
        <text x="101" y="74" text-anchor="middle" font-size="13" font-weight="800" fill="#4c1d95">${e("1. \u5B9A\u4E49 w \u65F6","1. Define w")}</text>
        <text x="101" y="102" text-anchor="middle" font-size="12" fill="#5b21b6">${e("\u5916\u5C42 id \u8FD0\u884C 1 \u6B21","Outer id runs once")}</text>
        <text x="101" y="128" text-anchor="middle" font-size="12" fill="#6d28d9">${e("\u5185\u5C42 (id 10) \u6C89\u7761\u{1F4A4}","Inner (id 10) sleeps \u{1F4A4}")}</text>
        <text x="101" y="156" text-anchor="middle" font-size="15" font-weight="800" fill="#4c1d95">count = 1</text>
        <path d="M184 109 L204 109" stroke="#7c3aed" stroke-width="3"/>
        <rect x="208" y="48" width="154" height="122" rx="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
        <text x="285" y="74" text-anchor="middle" font-size="13" font-weight="800" fill="#4c1d95">${e("2. \u8BFB\u53D6\u6253\u5370 w","2. Print w")}</text>
        <text x="285" y="102" text-anchor="middle" font-size="12" fill="#5b21b6">${e("\u53EB\u9192\u5185\u5C42 (id 10)\uFF01","Wakes inner (id 10)!")}</text>
        <text x="285" y="128" text-anchor="middle" font-size="12" fill="#6d28d9">${e("\u5F97\u5230\u771F\u6B63\u6570\u5B57","Returns real value")}</text>
        <text x="285" y="156" text-anchor="middle" font-size="15" font-weight="800" fill="#4c1d95">w = 10</text>
        <path d="M368 109 L388 109" stroke="#7c3aed" stroke-width="3"/>
        <rect x="392" y="48" width="144" height="122" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
        <text x="464" y="74" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">${e("3. \u518D\u67E5 count","3. Check count")}</text>
        <text x="464" y="108" text-anchor="middle" font-size="12" fill="#14532d">${e("\u4E24\u5C42\u90FD\u8FD0\u884C\u8FC7\u4E86","Both id calls ran")}</text>
        <text x="464" y="152" text-anchor="middle" font-size="18" font-weight="800" fill="#15803d">count = 2</text>
      </svg>`;case"truth-detective":return`<svg viewBox="0 0 560 198" class="concept-svg" role="img" aria-label="${e("\u4E24\u7EA7\u6C47\u62A5\u94FE\u5927\u8001\u677F\u56FE","Two-level reporting chains")}">
        <rect x="6" y="6" width="548" height="186" rx="18" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#312e81">${e("wheel \u89C4\u5219\uFF1A\u6570\u6E05\u6BCF\u4E00\u6761\u201C\u5458\u5DE5 \u2192 \u4E3B\u7BA1 \u2192 Warbucks\u201D\u7684\u4E24\u7EA7\u8DEF\u5F84\uFF01","wheel rule: Count every 2-step chain (worker \u2192 middle boss \u2192 Warbucks)!")}</text>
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
        <text x="280" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="#3730a3">${e("\u5171 4 \u6761\u4E0D\u540C\u8DEF\u5F84 \u2192 Warbucks \u88AB\u5217\u51FA 4 \u6B21\uFF01","4 different chains \u2192 Warbucks is listed 4 times!")}</text>
      </svg>`;case"locker-frames":return`<svg viewBox="0 0 560 205" class="concept-svg" role="img" aria-label="${e("\u591A\u5C42\u50A8\u7269\u67DC\u73AF\u5883\u5730\u56FE","Classroom locker environment map")}">
        <rect x="6" y="6" width="548" height="193" rx="18" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="2"/>
        <text x="280" y="29" text-anchor="middle" font-size="14" font-weight="700" fill="#0369a1">${e("\u8BCD\u6CD5\u5730\u5740 (\u5C42\u53F7 d, \u683C\u53F7 i)\uFF1A\u4ECE\u7B2C 0 \u5C42\u7B2C 0 \u683C\u5F00\u59CB\u6570\uFF01","Locker Address (row d, slot i): start counting from Row 0, Slot 0!")}</text>
        <text x="58" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#0c4a6e">Row 0</text>
        <rect x="98" y="46" width="66" height="34" rx="8" fill="#fff" stroke="#0284c7"/><text x="131" y="68" text-anchor="middle" font-size="14" font-family="monospace">0: y</text>
        <rect x="172" y="46" width="66" height="34" rx="8" fill="#fff" stroke="#0284c7"/><text x="205" y="68" text-anchor="middle" font-size="14" font-family="monospace">1: z</text>
        <text x="58" y="114" text-anchor="middle" font-size="13" font-weight="800" fill="#0c4a6e">Row 1</text>
        <rect x="98" y="92" width="66" height="34" rx="8" fill="#fff" stroke="#0284c7"/><text x="131" y="114" text-anchor="middle" font-size="14" font-family="monospace">0: a</text>
        <rect x="172" y="92" width="66" height="34" rx="8" fill="#fff" stroke="#0284c7"/><text x="205" y="114" text-anchor="middle" font-size="14" font-family="monospace">1: b</text>
        <rect x="246" y="92" width="66" height="34" rx="8" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/><text x="279" y="114" text-anchor="middle" font-size="14" font-family="monospace" font-weight="800" fill="#14532d">2: c \u2605</text>
        <rect x="320" y="92" width="66" height="34" rx="8" fill="#fff" stroke="#0284c7"/><text x="353" y="114" text-anchor="middle" font-size="14" font-family="monospace">3: d</text>
        <rect x="394" y="92" width="66" height="34" rx="8" fill="#fff" stroke="#0284c7"/><text x="427" y="114" text-anchor="middle" font-size="14" font-family="monospace">4: e</text>
        <text x="58" y="160" text-anchor="middle" font-size="13" font-weight="800" fill="#0c4a6e">Row 2</text>
        <rect x="98" y="138" width="66" height="34" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><text x="131" y="160" text-anchor="middle" font-size="14" font-family="monospace" font-weight="800" fill="#92400e">0: x \u2605</text>
        <rect x="172" y="138" width="66" height="34" rx="8" fill="#fff" stroke="#0284c7"/><text x="205" y="160" text-anchor="middle" font-size="14" font-family="monospace">1: y</text>
        <text x="395" y="159" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">c \u2192 (1 2) \xB7 x \u2192 (2 0) \xB7 w \u2192 not-found</text>
      </svg>`;case"stack-plates":return`<svg viewBox="0 0 560 195" class="concept-svg" role="img" aria-label="${e("\u6258\u76D8\u53E0\u6808\u5DE5\u4F5C\u539F\u7406","Cafeteria tray stack")}">
        <rect x="6" y="6" width="548" height="183" rx="18" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
        <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">${e("\u6808 = \u53E0\u9910\u76D8\uFF01\u9012\u5F52\u6BCF\u8FDB\u4E00\u5C42\u5C31\u538B\u76D8\u5B50 (save)\uFF0C\u5C3E\u9012\u5F52\u5FAA\u73AF\u53EA\u7528\u56FA\u5B9A\u9AD8\u5EA6\uFF01","Stack = Cafeteria Trays! Recursion piles trays up; tail loops reuse the same height!")}</text>
        <rect x="34" y="50" width="234" height="122" rx="14" fill="#fff1f2" stroke="#f43f5e" stroke-width="2"/>
        <text x="151" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#be123c">${e("\u9012\u5F52\uFF1A\u8D8A\u53E0\u8D8A\u9AD8","Recursion: Stack Grows")}</text>
        <rect x="86" y="84" width="130" height="18" rx="6" fill="#fecdd3" stroke="#e11d48"/>
        <text x="151" y="97" text-anchor="middle" font-size="11" font-family="monospace" fill="#881337">save n=2, continue</text>
        <rect x="86" y="106" width="130" height="18" rx="6" fill="#fecdd3" stroke="#e11d48"/>
        <text x="151" y="119" text-anchor="middle" font-size="11" font-family="monospace" fill="#881337">save n=3, continue</text>
        <rect x="86" y="128" width="130" height="18" rx="6" fill="#fecdd3" stroke="#e11d48"/>
        <text x="151" y="141" text-anchor="middle" font-size="11" font-family="monospace" fill="#881337">save n=4, continue</text>
        <text x="151" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">${e("\u9AD8\u5EA6\u968F n \u589E\u957F\uFF01","Height grows with n!")}</text>
        <rect x="292" y="50" width="234" height="122" rx="14" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
        <text x="409" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#047857">${e("\u5C3E\u9012\u5F52\u8FED\u4EE3\uFF1A\u56FA\u5B9A\u9AD8\u5EA6\uFF01","Tail Loop: Flat Height!")}</text>
        <rect x="344" y="118" width="130" height="24" rx="6" fill="#a7f3d0" stroke="#059669"/>
        <text x="409" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">${e("\u6700\u5927\u6808\u6DF1\u59CB\u7EC8 = 10","Max depth stays 10!")}</text>
        <text x="409" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">${e("\u7B97\u5B8C\u5C31\u6254\u6389\u65E7\u76D8\u5B50\uFF01","Reuses the same slot!")}</text>
      </svg>`;default:return ht("spell-machine",e)}}function xt(t){return t.match(/;[^\n]*|"(?:\\.|[^"\\])*"|,@|[()`',]|[^\s()`',;"]+|"/g)??[]}function ut(t,e){let i=xt(t),r=xt(e);return i.length===r.length&&i.every((s,l)=>s===r[l])}function Be(t,e){let i=0,r=0,s=0,l=0,a=[],c=1,h=!1,m=!1,f=!1;for(let g=0;g<t.length;g++){let w=t[g];if(w===`
`){c++,f=!1,m=!1;continue}if(!f){if(h){m?m=!1:w==="\\"?m=!0:w==='"'&&(h=!1);continue}if(w===";"){f=!0;continue}if(w==='"'){h=!0;continue}w==="("?(i++,a.push(c)):w===")"&&(r++,a.length>0?a.pop():(s++,l||(l=c)))}}let u=a.length,$=u===0&&s===0&&!h,k="";if(h)k=e?'A text quote " was opened but never closed!':'\u6709\u4E00\u4E2A\u53CC\u5F15\u53F7 " \u6253\u5F00\u4E86\u8FD8\u6CA1\u5408\u4E0A\u54E6\uFF01';else if(s>0)k=e?`Extra closing ) near line ${l} (${s} too many).`:`\u7B2C ${l} \u884C\u9644\u8FD1\u591A\u4E86 ${s} \u4E2A\u53F3\u62EC\u53F7 ) \u54E6\u3002`;else if(u>0){let g=a[a.length-1];k=e?`Missing ${u} closing ) \u2014 check the ( on line ${g}.`:`\u8FD8\u5DEE ${u} \u4E2A\u53F3\u62EC\u53F7 ) \u2014\u2014 \u770B\u770B\u7B2C ${g} \u884C\u7684 (\u3002`}else i===0?k=e?"Tip: Wrap Scheme spells in parentheses like (+ 2 3).":"\u5C0F\u63D0\u9192\uFF1AScheme \u5492\u8BED\u7528\u4E00\u5BF9\u62EC\u53F7\u5305\u8D77\u6765\uFF0C\u6BD4\u5982 (+ 2 3)\u3002":k=e?`All parentheses match! (${i} ${i===1?"pair":"pairs"})`:`\u62EC\u53F7\u5168\u90E8\u914D\u5BF9\u5566\uFF01\uFF08\u5171 ${i} \u5BF9\uFF09`;return{ok:$,openCount:i,closeCount:r,missingClose:u,extraClose:s,problemLine:s>0?l:u>0?a[a.length-1]:0,message:k}}function pt(t,e){let{error:i,actual:r="",expected:s="",input:l="",source:a=""}=t,c=(h,m)=>e?m:h;if(i){if(i==="Unbound name: _")return{title:c("\u8FD8\u6709\u5C0F\u7A7A\u7F3A _ \u6CA1\u586B\u5B8C\u54E6\uFF01","There is still a blank _ to fill!"),body:c("\u4EE3\u7801\u91CC\u7684 _ \u662F\u7559\u7ED9\u4F60\u586B\u7A7A\u7684\u5360\u4F4D\u7B26\u3002","The _ in the code is a blank spot waiting for your answer."),suggestion:c("\u628A\u6BCF\u4E2A _ \u66FF\u6362\u6210\u6570\u5B57\u3001\u540D\u5B57\u6216\u4E00\u6BB5\u5C0F\u7B97\u5F0F\u518D\u8FD0\u884C\u3002","Replace each _ with a number, variable name, or mini spell, then try again.")};if(i.startsWith("Unbound name:")){let h=i.slice(13).trim();return{title:c(`\u5B66\u9662\u8FD8\u4E0D\u8BA4\u8BC6\u201C${h}\u201D\u8FD9\u4E2A\u540D\u5B57`,`The academy doesn't know "${h}" yet`),body:c(`\u4F60\u7528\u5230\u4E86 ${h}\uFF0C\u4F46\u8FD8\u6CA1\u6709\u5148\u5B9A\u4E49\u5B83\uFF0C\u6216\u8005\u62FC\u5199\u5DEE\u4E86\u4E00\u70B9\u70B9\u3002`,`Your spell uses "${h}", which hasn't been defined yet (or has a small typo).`),suggestion:c(`\u68C0\u67E5 ${h} \u6709\u6CA1\u6709\u62FC\u9519\u5927\u5C0F\u5199\uFF1B\u5982\u679C\u662F\u65B0\u540D\u5B57\uFF0C\u8BB0\u5F97\u5148\u7528 (define ${h} ...) \u6559\u7ED9\u5B66\u9662\uFF01`,`Check the spelling of "${h}", or teach it first with (define ${h} ...).`)}}if(i==="Expected )"||i.includes("Unexpected token")){let h=Be(a,e);return{title:c("\u62EC\u53F7\u6CA1\u6709\u914D\u6210\u5BF9\u54E6\uFF01","Parentheses don't match up yet!"),body:h.message,suggestion:c("\u50CF\u5265\u6D0B\u8471\u4E00\u6837\uFF0C\u4ECE\u6700\u91CC\u9762\u90A3\u4E00\u5BF9 ( ) \u5F00\u59CB\u6570\uFF0C\u6BCF\u4E2A ( \u90FD\u8981\u627E\u4E00\u4E2A\u597D\u670B\u53CB )\u3002","Count from the innermost ( ) outward \u2014 every ( needs one matching ) buddy!")}}return i==="Expected a procedure"?{title:c("\u62EC\u53F7\u6700\u524D\u9762\u8981\u653E\u201C\u52A8\u4F5C/\u9B54\u6CD5\u540D\u201D\uFF01","Put the action FIRST right after ( !"),body:c("Scheme \u770B\u5230\u62EC\u53F7\u91CC\u7684\u7B2C\u4E00\u9879\u662F\u6570\u5B57\u800C\u4E0D\u662F\u9B54\u6CD5\uFF08\u6BD4\u5982\u5199\u6210\u4E86 (2 + 3) \u6216 ((5))\uFF09\u3002","Scheme found a number instead of an action right after ( \u2014 like (2 + 3) or ((5))."),suggestion:c("\u628A +\u3001* \u6216\u8FC7\u7A0B\u540D\u79FB\u5230\u62EC\u53F7\u6700\u524D\u9762\uFF0C\u4F8B\u5982 (+ 2 3) \u6216 (* x x)\u3002","Move +, *, or your spell name right after (, like (+ 2 3) or (* x x).")}:i.includes("argument")?{title:c("\u5582\u7ED9\u9B54\u6CD5\u673A\u5668\u7684\u6750\u6599\u6570\u91CF\u4E0D\u5BF9\uFF01","Wrong number of inputs for a spell!"),body:i==="Missing argument"?c("\u8FD9\u53F0\u9B54\u6CD5\u673A\u5668\u8FD8\u5C11\u4E86\u4E00\u4EFD\u8F93\u5165\u6750\u6599\u3002","A procedure was called with too few inputs."):c("\u8FD9\u53F0\u9B54\u6CD5\u673A\u5668\u6536\u5230\u4E86\u591A\u4F59\u7684\u8F93\u5165\u6750\u6599\u3002","A procedure was called with too many inputs."),suggestion:c("\u6570\u4E00\u6570 (define (\u540D\u5B57 \u53C2\u6570...)) \u91CC\u5199\u4E86\u51E0\u4E2A\u53C2\u6570\uFF0C\u8C03\u7528\u65F6\u5C31\u653E\u51E0\u4E2A\u6570\u3002","Count how many inputs the spell expects in its (define (...)) and pass that exact count.")}:i==="Division by zero"?{title:c("\u4E0D\u80FD\u9664\u4EE5 0 \u54E6\uFF01","Oops \u2014 division by zero!"),body:c("\u628A\u4E1C\u897F\u5206\u6210 0 \u4EFD\u662F\u6CA1\u6709\u610F\u4E49\u7684\uFF0C\u6240\u4EE5\u9664\u6CD5\u505C\u4E86\u4E0B\u6765\u3002","Splitting a number into 0 parts isn't allowed."),suggestion:c("\u7528 (if (= n 0) ... (/ ... n)) \u5148\u628A 0 \u62E6\u4F4F\uFF0C\u8FD9\u6837\u5C31\u4E0D\u4F1A\u771F\u7684\u9664\u4EE5 0 \u4E86\u3002","Guard it with (if (= n 0) ... (/ ... n)) so division only runs when n is not 0.")}:i==="Expected a number"?{title:c("\u7B97\u672F\u9B54\u6CD5\u53EA\u80FD\u5403\u6570\u5B57\u54E6\uFF01","Math spells only accept numbers!"),body:c("\u4F60\u628A\u4E00\u4E2A\u5217\u8868\u3001\u7B26\u53F7\u6216\u51FD\u6570\u672C\u8EAB\u4F20\u7ED9\u4E86 +\u3001-\u3001*\u3001/\u3002","Something other than a number (like a list or procedure) was passed to +, -, *, or /."),suggestion:c("\u68C0\u67E5\u662F\u4E0D\u662F\u5FD8\u4E86\u7528 (car ...) \u53D6\u51FA\u6570\u5B57\uFF0C\u6216\u5FD8\u4E86\u7ED9\u51FD\u6570\u52A0\u62EC\u53F7\u53BB\u8C03\u7528\u5B83\u3002","Check if you need (car ...) to grab a number, or parentheses to actually call a procedure.")}:i==="Expected a pair"?{title:c("car / cdr \u53EA\u80FD\u6253\u5F00\u6709\u4E1C\u897F\u7684\u76D2\u5B50\uFF01","car / cdr needs a non-empty box!"),body:c("\u4F60\u8BD5\u7740\u4ECE\u4E00\u4E2A\u7A7A\u5217\u8868 '() \u6216\u666E\u901A\u6570\u5B57\u91CC\u7528 car / cdr \u53D6\u4E1C\u897F\u3002","You tried to use car or cdr on an empty list '() or a plain number."),suggestion:c("\u5148\u7528 (if (null? xs) ...) \u68C0\u67E5\u5217\u8868\u662F\u4E0D\u662F\u7A7A\u4E86\uFF0C\u518D\u8C03\u7528 car \u548C cdr\u3002","Check (if (null? xs) ...) first before calling car or cdr.")}:i==="Step limit"||i.includes("stack")||i.includes("Timed out")||i.includes("\u8D85\u65F6")?{title:c("\u9B54\u6CD5\u8FDB\u5165\u4E86\u65E0\u9650\u5FAA\u73AF\uFF01","Your spell ran in an endless loop!"),body:c("\u5492\u8BED\u4E00\u76F4\u5728\u91CD\u590D\u8C03\u7528\u81EA\u5DF1\uFF0C\u6CA1\u6709\u8D70\u5230\u505C\u4E0B\u6765\u7684\u51FA\u53E3\u3002","The spell kept repeating forever without hitting a stopping case."),suggestion:c("\u68C0\u67E5 (if ...) \u6216 (cond ...) \u7684\u505C\u6B62\u6761\u4EF6\uFF0C\u5E76\u786E\u8BA4\u6BCF\u6B21\u9012\u5F52\u65F6\u6570\u5B57\u90FD\u5728\u53D8\u5C0F\u3001\u5217\u8868\u90FD\u5728\u53D8\u77ED\u3002","Check your stopping condition in (if ...) or (cond ...) and make sure the input shrinks each step.")}:i==="Missing expression"?{title:c("\u7F16\u8F91\u5668\u91CC\u8FD8\u6CA1\u6709\u5B8C\u6574\u7684\u5492\u8BED\u54E6","There is no spell to run yet"),body:c("\u8BF7\u5199\u4E00\u6BB5 Scheme \u8868\u8FBE\u5F0F\u518D\u70B9\u8FD0\u884C\u3002","Write a Scheme expression first, then press Run."),suggestion:c("\u53EF\u4EE5\u70B9\u4E0B\u9762\u7684\u201C\u4EE3\u7801\u79EF\u6728\u201D\u6309\u94AE\u5E2E\u81EA\u5DF1\u5F00\u5934\uFF01","Try tapping one of the Code Chips below to get started!")}:{title:c("\u65BD\u6CD5\u9047\u5230\u4E00\u70B9\u5C0F\u72B6\u51B5","The spell ran into a small snag"),body:i,suggestion:c("\u70B9\u4E0B\u9762\u7684\u201C\u5206\u7EA7\u63D0\u793A\u201D\u4E00\u6B65\u6B65\u770B\u770B\u601D\u8DEF\u5427\uFF01","Open the next Hint below to walk through it step by step!")}}return r==="#procedure"?{title:c("\u4F60\u4EA4\u51FA\u7684\u662F\u201C\u673A\u5668\u672C\u8EAB\u201D\uFF0C\u8FD8\u6CA1\u542F\u52A8\u5B83\uFF01","You returned the machine itself instead of running it!"),body:c("\u7ED3\u679C\u662F #procedure\uFF0C\u8BF4\u660E\u8FD9\u91CC\u8FD4\u56DE\u7684\u662F\u4E00\u4E2A\u51FD\u6570\uFF0C\u4F46\u9898\u76EE\u60F3\u8981\u7B97\u51FA\u5177\u4F53\u7684\u503C\u3002","The result was #procedure, meaning a procedure came back instead of its output value."),suggestion:c("\u68C0\u67E5\u6709\u6CA1\u6709\u5C11\u5199\u4E00\u5BF9\u62EC\u53F7\u53BB\u8C03\u7528\u5B83\uFF0C\u4F8B\u5982\u628A f \u6539\u6210 (f x)\u3002","Check if you need parentheses to call it, like (f x) instead of f.")}:r==="ok"?{title:c("\u5492\u8BED\u5B58\u597D\u4E86\uFF0C\u4F46\u8FD8\u6CA1\u6709\u8FD4\u56DE\u7ED3\u679C\u54E6","The spell was saved, but nothing was returned"),body:c("(define ...) \u4F1A\u8FD4\u56DE ok\u3002\u5982\u679C\u9898\u76EE\u8981\u4F60\u7B97\u4E00\u4E2A\u7ED3\u679C\uFF0C\u6700\u540E\u4E00\u884C\u8981\u5199\u51FA\u8868\u8FBE\u5F0F\u3002","(define ...) returns ok. If the puzzle asks for a value, put that expression on the last line."),suggestion:c("\u70B9\u5F00\u7B2C 3 \u7EA7\u63D0\u793A\u770B\u770B\u586B\u7A7A\u9AA8\u67B6\u957F\u4EC0\u4E48\u6837\uFF01","Check Hint 3 to see the exact shape of the answer!")}:{title:c("\u79BB\u76EE\u6807\u5F88\u8FD1\u5566\uFF0C\u7ED3\u679C\u5DEE\u4E86\u4E00\u70B9\u70B9\uFF01","Close! The output doesn't match the goal yet."),body:l?c(`\u6D4B\u8BD5 ${l} \u65F6\uFF0C\u4F60\u7684\u5492\u8BED\u7B97\u51FA ${r}\uFF0C\u4F46\u76EE\u6807\u60F3\u8981 ${s}\u3002`,`For ${l}, your spell gave ${r}, but the goal is ${s}.`):c(`\u4F60\u7684\u5492\u8BED\u7B97\u51FA ${r||"(\u7A7A)"}\uFF0C\u4F46\u76EE\u6807\u60F3\u8981 ${s||"\u53E6\u4E00\u4E2A\u503C"}\u3002`,`Your spell gave ${r||"(nothing)"}, while the goal is ${s||"a different value"}.`),suggestion:c("\u70B9\u201C\u67E5\u770B\u4E0B\u4E00\u7EA7\u63D0\u793A\u201D\u514D\u8D39\u770B\u62C6\u6B65\u8BB2\u89E3\u6216\u4E00\u952E\u586B\u5165\u9AA8\u67B6\uFF0C\u5B8C\u5168\u4E0D\u6263\u5206\u54E6\uFF01","Tap the next Hint below (100% free!) for a step-by-step walkthrough or a fill-in skeleton.")}}var P=[["1.1","1.3","1.5","1.17","1.42"],["2.7","2.17","2.21","2.25","2.67"],["3.1","3.2","3.12","3.38","3.53"],["4.27","4.38","4.42","4.65"],["5.2","5.8","5.20","5.41"]],Yt={"1.1":1,"1.3":1,"1.5":1,"1.17":2,"1.42":3,"2.7":1,"2.17":2,"2.21":2,"2.25":2,"2.67":3,"3.1":1,"3.2":1,"3.12":3,"3.38":4,"3.53":5,"4.27":2,"4.38":3,"4.42":3,"4.65":4,"5.2":1,"5.8":2,"5.20":3,"5.41":5},Kt=["1.10","1.15","1.16","1.18","1.20","1.37","1.40","1.43","2.4","2.27","2.28","2.34","2.36","2.37","2.75","2.77","3.9","3.17","3.18","3.20","3.39","3.54","3.58","3.71","4.6","4.25","4.29","4.40","4.43","5.14","5.26","5.27","5.35"],_e=P.flat();function Re(t){return _e.includes(t)?"main":Kt.includes(t)?"advanced":["2.42","2.52","2.97","3.48","3.80","4.44","4.78","4.79","5.19","5.50","5.51","5.52"].includes(t)?"project":"side"}var Ge=`(define (p)
  (p))
(define (test x y)
  (if (= x 0)
      0
      y))
(test 0 (p))`,_={"1.1":["(list ...)","","(10 12 8 3 6 19 #f 4 16 6 16)"],"1.2":["(/ ... ...)","",String(-74/300)],"1.3":[`(define (largest a b c)
  0)`,"(list (largest 1 3 2) (largest 3 3 1) (largest -4 -2 -1))","(13 18 5)"],"1.5":["(list '... ...)","","(loop 0)"],"1.10":["(list ...)","","(1024 65536 65536)"],"1.15":["0","","5"],"1.16":[`(define (power b n)
  1)`,"(list (power 3 0) (power 2 10) (power 5 3))","(1 1024 125)"],"1.17":[`(define (mul a b)
  0)`,"(list (mul 2 0) (mul 4 9) (mul 7 3))","(0 36 21)"],"1.18":[`(define (mul a b)
  0)`,"(list (mul 0 3) (mul 3 0) (mul 9 8) (mul 3 11))","(0 0 72 33)"],"1.20":["(list ... ...)","","(18 4)"],"1.21":["(list ...)","","(199 1999 7)"],"1.37":["0","","11"],"1.40":[`(define (cubic a b c)
  (lambda (x)
    0))`,"(list ((cubic 1 2 3) 2) ((cubic 0 0 1) 3))","(19 28)"],"1.41":[`(define (double f)
  f)`,"(((double (double double)) (lambda (x) (+ x 1))) 5)","21"],"1.42":[`(define (compose f g)
  (lambda (x)
    x))`,`(list ((compose abs (lambda (x) (- x 5))) 2)
      ((compose (lambda (x) (* x x)) (lambda (x) (+ x 1))) 6))`,"(3 49)"],"1.43":[`(define (repeated f n)
  f)`,"((repeated (lambda (x) (* x x)) 2) 5)","625"],"2.4":[`(define (cdr-proc z)
  0)`,"(cdr-proc (lambda (select) (select 8 12)))","12"],"2.7":[`(define (upper-bound x)
  0)
(define (lower-bound x)
  0)`,"(list (upper-bound (cons 2 9)) (lower-bound (cons -1 2)))","(9 -1)"],"2.17":[`(define (last-pair xs)
  xs)`,"(last-pair '(23 72 149 34))","(34)"],"2.18":[`(define (reverse xs)
  xs)`,"(list (reverse '(1 4 9 16 25)) (reverse '()) (reverse '(a b)))","((25 16 9 4 1) () (b a))"],"2.20":[`(define (same-parity x . xs)
  xs)`,"(list (same-parity 1 2 3 4 5) (same-parity 2 3 4))","((1 3 5) (2 4))"],"2.21":[`(define (square-list xs)
  xs)`,"(square-list '(1 2 3 4))","(1 4 9 16)"],"2.25":["(list ... ... ...)","","(7 7 7)"],"2.26":["(list ... ... ...)","","((1 2 3 4 5 6) ((1 2 3) 4 5 6) ((1 2 3) (4 5 6)))"],"2.27":[`(define (deep-reverse xs)
  xs)`,"(deep-reverse '((1 2) (3 4)))","((4 3) (2 1))"],"2.28":[`(define (fringe tree)
  tree)`,"(fringe '((1 2) (3 (4))))","(1 2 3 4)"],"2.30":[`(define (square-tree tree)
  tree)`,"(square-tree '(1 (2 (3 4)) 5))","(1 (4 (9 16)) 25)"],"2.31":[`(define (tree-map f tree)
  tree)`,"(tree-map abs '(-1 (2 -3) (-4)))","(1 (2 3) (4))"],"2.34":["0","","79"],"2.35":[`(define (count-leaves tree)
  0)`,"(list (count-leaves '((1 2) 3)) (count-leaves '()))","(3 0)"],"2.36":[`(define (accumulate-n op init seqs)
  nil)`,"(accumulate-n + 0 '((1 2 3) (4 5 6) (7 8 9) (10 11 12)))","(22 26 30)"],"2.37":[`(define (transpose rows)
  rows)
(define (matrix-*-vector m v)
  v)
(define (matrix-*-matrix m n)
  m)`,`(define a '((1 2) (3 4)))
(list (transpose a) (matrix-*-vector a '(2 1)) (matrix-*-matrix a a))`,"(((1 3) (2 4)) (4 10) ((7 10) (15 22)))"],"2.55":["'...","","quote"],"2.61":[`(define (adjoin-set x xs)
  xs)`,"(list (adjoin-set 4 '(1 3 5)) (adjoin-set 2 '(1 2 3)))","((1 3 4 5) (1 2 3))"],"2.67":["'(...)","","(A D A B B C A)"],"2.70":["(list ... ...)","","(84 108)"],"2.75":[`(define (make-from-mag-ang r a)
  (lambda (op)
    0))`,`(define z (make-from-mag-ang 3 0))
(list (z 'real-part)
      (z 'imag-part)
      (z 'magnitude)
      ((make-from-mag-ang 2 1) 'angle))`,"(3 0 3 1)"],"2.77":["(list ... ...)","","(5 2)"],"3.1":[`(define (make-accumulator n)
  (lambda (x)
    x))`,`(define a (make-accumulator 5))
(define b (make-accumulator 1))
(list (a 10) (b 2) (a 10))`,"(15 3 25)"],"3.2":[`(define (make-monitored f)
  f)`,`(define s (make-monitored sqrt))
(list (s 100) (s 'how-many-calls?))`,"(10 1)"],"3.9":["(list ... ...)","","(1 7)"],"3.12":["'((...) (...))","","((b) (b c d))"],"3.14":["(list ... ...)","","((a) (d c b a))"],"3.17":[`(define (count-pairs x)
  0)`,`(define x (cons 1 2))
(define y (cons x x))
(set-cdr! x y)
(count-pairs y)`,"2"],"3.18":[`(define (cycle? xs)
  #f)`,`(define x (list 1 2))
(set-cdr! (cdr x) x)
(list (cycle? x) (cycle? '(1 2 1)))`,"(#t #f)"],"3.20":["0","","17"],"3.38":["'(...)","","(35 40 45 50)"],"3.39":["'(...)","","(11 100 101 121)"],"3.53":["'(...)","","(1 2 4 8 16)"],"3.54":["(define factorials (cons-stream 1 nil))","(stream-car (stream-cdr (stream-cdr (stream-cdr factorials))))","24"],"3.58":["'((...) (...))","","((1 4 2 8 5 7) (3 7 5 0 0 0))"],"3.71":["'(...)","","(4104 13832 20683 32832 39312)"],"4.6":[`(define (expand form)
  form)`,"(expand '(let ((x 1) (y 2)) (+ x y)))","((lambda (x y) (+ x y)) 1 2)"],"4.25":["(list '... ...)","","(loop 120)"],"4.27":["(list ...)","","(1 10 2)"],"4.29":["(list ... ...)","","(1 2)"],"4.38":["0","","5"],"4.40":["(list ... ...)","","(3125 120)"],"4.42":["'(...)","","(Kitty Joan Betty Mary Ethel)"],"4.43":["(list '... ...)","","(Downing 2)"],"4.65":["0","","4"],"5.2":[`(define (machine n)
  (let loop ((product 1)
             (counter 1))
    product))`,"(list (machine 1) (machine 4) (machine 6))","(1 24 720)"],"5.8":["0","","3"],"5.14":[`(define (pushes n)
  0)`,"(map pushes '(1 2 5 9))","(0 2 8 16)"],"5.20":["0","","3"],"5.26":[`(define (stats n)
  (list 0 0))`,"(map stats '(1 4 10))","((10 64) (10 169) (10 379))"],"5.27":[`(define (stats n)
  (list 0 0))`,"(map stats '(1 4 10))","((8 16) (23 112) (53 304))"],"5.35":["'(...)","","(define (f x) (+ x (g (+ x 2))))"],"5.41":[`(define (find-variable name env)
  'not-found)`,`(define e '((y z) (a b c d e) (x y)))
(map (lambda (k) (find-variable k e)) '(c x w))`,"((1 2) (2 0) not-found)"]};function mt(t,e){return t==="1.2"?Math.abs(Number(e)+74/300)<1e-10:_[t]?.[2]===e}function gt(){return{version:2,tips:!0,tutorial:De(),lang:1,reader:1,free:!1,parentMode:!1,music:!0,sfx:!0,read:[],warmups:[],done:[],mastered:[],cleared:[],wins:[],drafts:{},inventory:{},topic:"1",depth:0}}function Ve(t,e){if(!t||typeof t!="object")throw Error("Invalid save");let i=t;if(![1,2].includes(i.version))throw Error("Unsupported save");let r=e.map(f=>f.id),s=e.flatMap(f=>Object.keys(f.exercises));function l(f,u){if(!Array.isArray(f))throw Error("Invalid list");return[...new Set(f.filter($=>u.includes($)))]}function a(f){if(f===void 0)return[];if(!Array.isArray(f))throw Error("Invalid list");return[...new Set(f.filter(u=>typeof u=="string"&&/^[\w.:-]{1,40}$/.test(u)))]}function c(f){if(!f||typeof f!="object"||Array.isArray(f))throw Error("Invalid projects");return Object.fromEntries(Object.entries(f).filter(([u,$])=>/^[\p{L}\p{N} _.-]{1,80}$/u.test(u)&&typeof $=="string"&&$.length<=2e5))}let h=[1,2,3,4,5],m=l(i.done??i.completed,s);return{version:2,tips:i.tips!==!1,tutorial:De(i.tutorial),done:m,lang:i.lang===0?0:1,reader:i.reader===2||i.reader===0?i.reader:1,topic:r.includes(i.topic)?i.topic:"1",free:i.free===!0,parentMode:i.parentMode===!0,depth:[0,1,2].includes(i.depth)?i.depth:0,read:l(i.read??[],r),warmups:a(i.warmups),mastered:l(i.mastered??[],m.filter(f=>_[f])),cleared:l(i.cleared??[],h),wins:l(i.wins??[],h),drafts:c(i.drafts??{}),inventory:c(i.inventory??{}),music:i.music!==!1,sfx:i.sfx!==!1}}function Q(t,e){return t.free||e===1||P.slice(0,e-1).every((i,r)=>t.cleared.includes(r+1)||i.every(s=>t.mastered.includes(s)))}function Ye(t,e){let i=Number(e[0]),r=Number(e.split(".")[1]||1);return t.free||t.cleared.includes(i)||Q(t,i)&&P[i-1].filter(s=>(Yt[s]??1)<r).every(s=>t.mastered.includes(s))}function me(t){return{hp:24,foe:18+t*4,round:1}}function yt(t,e,i){let r=Number(i);if(!Number.isInteger(r)||!i||Math.abs(r)>12||!r)throw Error("Invalid spell");let s=t.round%3===0?12:3+e,l=Math.min(s,Math.max(0,-r)),a=Math.max(0,r)+Math.floor(l/2),c=Math.max(0,t.foe-a);return{hp:c===0?t.hp:Math.max(0,t.hp+l-s),foe:c,round:t.round+1}}function wt(t,e){let i=Object.keys(e).filter(a=>a[0]===t[0]),r=i.indexOf(t),s=[t,i[(r+1)%i.length],i[(r+3)%i.length]],l=(Number(t[0])+r*7)%3;return s.slice(l).concat(s.slice(0,l))}var bt={1:["(+ _ _)","(* _ _)","(if (= _ _) _ _)",`(define (_ x)
  _)`],2:["(car _)","(cdr _)","(cons _ _)","(list _ _)","(map _ _)","(null? _)"],3:[`(lambda (x)
  _)`,"(set! _ _)",`(begin
  _
  _)`,"(cons-stream _ _)"],4:["(list _ _)","(quote _)",`(let ((x _))
  _)`,`(cond (_ _)
      (else _))`],5:[`(let loop ((n _))
  _)`,`(if (> _ _)
    _
    _)`,"(list _ _)"]};function ae(t,e,i=""){let r=[];if(i){let a=t.hints[i];a?.guideId&&r.push(a.guideId),r.push("ex:"+i)}let s=e.split(".");for(let a=s.length;a>=1;a--)r.push(s.slice(0,a).join("."));for(let a of r)if(t.guides[a])return t.guides[a];let l=e[0]||"1";return t.guides[l]??Object.values(t.guides)[0]}function Zt(t){let e=_[t];if(!e)return`; Step 1: Write your idea or mini Scheme experiment here
`;let i=e[0];return i.includes("_")?i:i.includes("...")?i.replace(/\.\.\./g,"_"):i.trim()==="0"?"_":i.replace(/\n  (?:0|1|xs|f|x|#f|'not-found|form|product)\)/g,`
  _)`)}function je(t,e,i,r,s,l){let a=t.hints[e];if(a)return a;let c=Number(e[0])||1,h=s[e],m=r[i]??r[String(c)],f=_[e],u=l["tip"+e],$=`\u8FD9\u9053\u9898\u7684\u6311\u6218\u662F\uFF1A${h[0]}\u3002\u8BB0\u4F4F\u672C\u8282\u53E3\u8BC0\uFF1A${m[1]}`,k=`Here is your quest: ${h[1]}. Remember this chapter's rule: ${m[2]}`,g=u?`\u62C6\u6B65\u601D\u8DEF\uFF1A${u[0]}${f?.[1]?` \u5148\u62FF\u6D4B\u8BD5\u91CC\u7684\u7B2C\u4E00\u4E2A\u4F8B\u5B50\u624B\u7B97\u4E00\u904D\uFF1A${f[1].split(`
`)[0]}`:""}`:f?.[1]?"\u4E00\u6B65\u6B65\u6765\uFF1A1) \u5148\u770B\u4E0B\u65B9\u6D4B\u8BD5\u8868\u8FBE\u5F0F\u600E\u4E48\u8C03\u7528\u4F60\u7684\u5492\u8BED\uFF1B2) \u62FF\u6700\u7B80\u5355\u7684\u8F93\u5165\u5728\u5FC3\u91CC\u7B97\u4E00\u904D\u76EE\u6807\u503C\uFF1B3) \u4FDD\u7559\u51FD\u6570\u540D\u548C\u53C2\u6570\uFF0C\u53EA\u628A\u51FD\u6570\u4F53\u586B\u51FA\u6765\u3002":"\u4E00\u6B65\u6B65\u6765\uFF1A1) \u5148\u7528\u7F16\u8F91\u5668\u8FD0\u884C\u672C\u8282\u793A\u4F8B\u770B\u770B\u4F1A\u53D1\u751F\u4EC0\u4E48\uFF1B2) \u5BF9\u7167\u9898\u76EE\u91CC\u7684\u7EBF\u7D22\u4E00\u6B65\u6B65\u63A8\u7B97\u7ED3\u679C\uFF1B3) \u628A\u4F60\u7684\u601D\u8DEF\u6216 Scheme \u8868\u8FBE\u5F0F\u5199\u4E0B\u6765\u3002",w=u?`Step-by-step clue: ${u[1]}${f?.[1]?` Try tracing the first test by hand: ${f[1].split(`
`)[0]}`:""}`:f?.[1]?"Take it step by step: 1) Check how the test calls your spell; 2) Work out the easiest test input by hand; 3) Keep the spell name and parameters, and fill in the body.":"Take it step by step: 1) Run the section example to see how it behaves; 2) Follow the clues one step at a time; 3) Write your answer or Scheme test in the editor.",L=Zt(e),S=f?["\u70B9\u201C\u586B\u5165\u9AA8\u67B6\u201D\u653E\u8FDB\u7F16\u8F91\u5668\uFF0C\u518D\u628A _ \u6362\u6210\u4F60\u7B97\u597D\u7684\u8868\u8FBE\u5F0F\uFF01",'Tap "Fill skeleton" to put this starter in the editor, then replace each _ with your spell!']:["\u5148\u5728\u7F16\u8F91\u5668\u91CC\u5199\u4E0B\u4F60\u7684\u63A8\u7406\u6B65\u9AA4\uFF0C\u4E5F\u53EF\u4EE5\u5199\u51E0\u884C Scheme \u9A8C\u8BC1\u81EA\u5DF1\u7684\u60F3\u6CD5\u3002","Write your reasoning in the editor \u2014 you can also run small Scheme tests to check your idea."],B=[`\u5B8C\u6574\u601D\u8DEF\uFF1A${h[2]}`,`How it works: ${h[3]}`];return{story:[$,k],steps:[g,w],skeleton:L,skeletonNote:S,walkthrough:B,chips:bt[c]??bt[1],guideId:ae(t,i,e).id}}var we=[[21,74],[50,84],[80,73],[78,47],[50,38]];function $t(t){t.width=960,t.height=710;let e=t.getContext("2d");if(!e)return Promise.resolve();let i=e,r=270,s=510,l=performance.now(),a=0;function c(f,u,$,k){i.save(),i.translate(f,u),i.fillStyle=`rgba(255, 232, 138, ${k.toFixed(3)})`,i.beginPath();for(let g=0;g<8;g++){let w=g*Math.PI/4,L=g%2===0?$:$*.42,S=Math.cos(w)*L,B=Math.sin(w)*L;g===0?i.moveTo(S,B):i.lineTo(S,B)}i.closePath(),i.fill(),i.restore()}function h(f,u,$){i.save(),i.translate(f,u+$),i.fillStyle="rgba(38, 86, 114, 0.25)",i.beginPath(),i.ellipse(0,6-$*.4,18,6,0,0,Math.PI*2),i.fill(),i.fillStyle="#e05a5a",i.strokeStyle="#ffd97d",i.lineWidth=2.5,i.beginPath(),i.moveTo(-15,0),i.lineTo(0,-32),i.lineTo(15,0),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#ffe0bd",i.beginPath(),i.arc(0,-25,9,0,Math.PI*2),i.fill(),i.fillStyle="#2b3a55",i.beginPath(),i.arc(-3,-25,1.3,0,Math.PI*2),i.arc(3,-25,1.3,0,Math.PI*2),i.fill(),i.fillStyle="#2a6f97",i.strokeStyle="#ffd97d",i.lineWidth=2,i.beginPath(),i.moveTo(-16,-29),i.lineTo(2,-50),i.lineTo(9,-48),i.lineTo(7,-42),i.lineTo(16,-29),i.closePath(),i.fill(),i.stroke(),i.strokeStyle="#9c6644",i.lineWidth=2.5,i.beginPath(),i.moveTo(10,-8),i.lineTo(22,-31),i.stroke(),c(22,-31,8+Math.sin(a*4)*1.4,.96),i.restore()}function m(f){requestAnimationFrame(m);let u=Math.min(.05,(f-l)/1e3);if(l=f,t.hidden||!t.offsetWidth)return;a+=u;let $=Math.max(0,Math.min(we.length-1,Number(t.dataset.year||1)-1)),[k,g]=we[$];r+=(k*9.6+50-r)*.09,s+=(g*7.1-24-s)*.09,i.clearRect(0,0,960,710);for(let w=0;w<42;w++){let L=(w*173+12*Math.sin(w+a*1.2))%960,S=700-(a*14+w*83)%700,B=1.6+w%3*.9,R=.35+.35*Math.sin(w*1.7+a*2.2);w%5===0?c(L,S,B*2.2,R):(i.fillStyle=`rgba(255, 245, 196, ${R.toFixed(3)})`,i.beginPath(),i.arc(L,S,B,0,Math.PI*2),i.fill())}h(r,s,3*Math.sin(a*2.4))}return requestAnimationFrame(m),Promise.resolve()}var kt=[{year:1,name:"Candlekeep Morning (C Major)",bpm:82,lead:"marimba",chords:[[60,64,67,72],[59,62,67,71],[57,60,64,67],[53,57,60,64],[60,64,67,72],[50,57,60,65],[55,59,62,67],[60,64,67,72]],bass:[48,47,45,41,48,50,43,48],arpOrder:[0,-1,1,2,3,-1,2,-1],melody:[72,0,76,79,0,76,74,0,79,0,74,0,71,0,0,0,72,0,76,72,69,0,72,0,74,0,72,69,65,0,0,0,76,0,79,84,0,81,79,0,77,0,74,0,72,0,74,0,79,0,76,74,71,0,74,0,72,0,0,76,72,0,0,0]},{year:2,name:"Starlight Archive (F Major)",bpm:80,lead:"celesta",chords:[[53,57,60,65],[52,55,60,64],[50,53,57,60],[58,62,65,69],[53,57,60,65],[55,58,62,65],[60,64,67,70],[53,57,60,65]],bass:[41,40,38,46,41,43,48,41],arpOrder:[0,2,-1,3,1,-1,2,-1],melody:[77,0,81,0,84,0,81,79,76,0,79,0,72,0,0,0,74,0,77,81,0,79,77,0,74,0,77,0,81,0,0,0,84,0,81,77,0,79,81,0,79,0,74,0,77,0,0,0,79,0,81,79,76,0,72,0,77,0,0,0,81,0,0,0]},{year:3,name:"Echo Woodland (G Major)",bpm:78,lead:"flute",chords:[[55,59,62,67],[54,57,62,66],[52,55,59,62],[60,64,67,71],[55,59,62,67],[57,60,64,67],[50,57,62,66],[55,59,62,67]],bass:[43,42,40,48,43,45,50,43],arpOrder:[0,-1,1,-1,2,3,-1,1],melody:[79,0,74,0,71,74,79,0,78,0,74,0,69,0,0,0,76,0,79,76,74,0,71,0,72,0,76,0,79,0,0,0,83,0,79,0,76,79,74,0,72,0,76,74,72,0,69,0,74,0,78,0,81,0,78,0,79,0,0,0,0,0,0,0]},{year:4,name:"Twin Spires Mystery (D Major)",bpm:84,lead:"marimba",chords:[[50,54,57,62],[49,57,61,64],[59,62,66,69],[55,59,62,66],[50,54,57,62],[52,55,59,62],[57,61,64,67],[50,54,57,62]],bass:[38,49,47,43,38,40,45,38],arpOrder:[0,1,-1,2,-1,3,2,-1],melody:[74,0,78,0,81,78,74,0,76,0,81,0,73,0,0,0,71,0,74,78,0,76,74,0,79,0,74,0,71,0,0,0,78,0,81,86,0,83,81,0,79,0,76,0,74,0,71,0,73,0,76,81,0,79,76,0,74,0,0,78,74,0,0,0]},{year:5,name:"Sky Citadel Flight (F Lydian)",bpm:80,lead:"celesta",chords:[[53,57,60,65],[53,55,59,62],[52,55,59,64],[57,60,64,67],[58,62,65,69],[60,64,67,72],[50,57,60,65],[53,57,60,65]],bass:[41,41,40,45,46,48,50,41],arpOrder:[0,-1,2,1,3,-1,2,1],melody:[77,0,81,84,0,83,81,0,79,0,83,0,86,0,0,0,84,0,79,76,0,79,83,0,81,0,76,0,72,0,0,0,74,0,77,81,0,84,81,0,79,0,84,0,88,0,0,0,86,0,84,81,79,0,77,0,81,0,0,84,77,0,0,0]}];function zt(t){let e=Math.max(0,Math.min(kt.length-1,Math.round(t)-1));return kt[e]}function Jt(t){return 440*2**((t-69)/12)}var le,j,ge,ye,Ke=0,Ne=0,He=1,Mt=!0;function X(t,e,i,r,s,l,a,c,h,m=!1){let f=Jt(i),u=t.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(a,r),u.frequency.exponentialRampToValueAtTime(Math.max(260,a*.45),r+s);let $=t.createGain();$.gain.setValueAtTime(1e-4,r),$.gain.linearRampToValueAtTime(c,r+h),$.gain.exponentialRampToValueAtTime(1e-4,r+s),u.connect($),$.connect(e),m&&ye&&$.connect(ye);for(let k of l){let g=t.createOscillator(),w=t.createGain();g.type=k.wave,g.frequency.setValueAtTime(f*k.ratio,r),k.detune&&g.detune.setValueAtTime(k.detune,r),w.gain.setValueAtTime(k.weight,r),g.connect(w).connect(u),g.start(r),g.stop(r+s+.03)}}function Ae(t,e,i,r,s,l=!0){X(t,e,i,r,.72,[{ratio:1,weight:.78,wave:"sine"},{ratio:4,weight:.16,wave:"sine"},{ratio:2,weight:.06,wave:"triangle"}],2200,s,.008,l)}function St(t,e,i,r,s,l=!0){X(t,e,i,r,1.15,[{ratio:1,weight:.72,wave:"sine",detune:-2},{ratio:2,weight:.2,wave:"sine",detune:2},{ratio:3,weight:.08,wave:"triangle"}],3400,s,.012,l)}function Qt(t,e,i,r,s,l=!0){X(t,e,i,r,1.05,[{ratio:1,weight:.76,wave:"sine",detune:-3},{ratio:1,weight:.16,wave:"triangle",detune:3},{ratio:2,weight:.08,wave:"sine"}],1850,s,.065,l)}function Tt(t,e,i,r,s){X(t,e,i,r,.95,[{ratio:1,weight:.82,wave:"triangle"},{ratio:2,weight:.18,wave:"sine"}],1900,s,.015,!0)}function Xt(){if(!le||!j||!Mt||document.hidden||le.state!=="running")return;let t=le,e=zt(He),i=Ne%64,r=Math.floor(i/8),s=i%8,l=e.chords[r],a=t.currentTime+.02;if(s===0){for(let m of l.slice(0,3))X(t,j,m,a,2.9,[{ratio:1,weight:.75,wave:"sine",detune:-3},{ratio:1,weight:.25,wave:"sine",detune:3}],780,.016,.38);X(t,j,e.bass[r],a,1.35,[{ratio:1,weight:.85,wave:"sine"},{ratio:2,weight:.15,wave:"triangle"}],520,.045,.03)}else s===4&&X(t,j,e.bass[r]+7,a,.85,[{ratio:1,weight:1,wave:"sine"}],460,.026,.025);let c=e.arpOrder[s];c>=0&&Tt(t,j,l[c],a,.024);let h=e.melody[i];h>0&&(e.lead==="marimba"?Ae(t,j,h,a,.048):e.lead==="celesta"?St(t,j,h,a,.038):Qt(t,j,h,a,.036)),Ne=(Ne+1)%64}function vt(){Ke&&window.clearInterval(Ke);let t=zt(He),e=Math.round(60/t.bpm/2*1e3);Ke=window.setInterval(Xt,e)}function ei(t,e,i){let r=t.currentTime+.01;i>=80?[72,76,79,84].forEach((s,l)=>{St(t,e,s,r+l*.065,.085,!0)}):i>=72?[69,74,81].forEach((s,l)=>{Tt(t,e,s,r+l*.05,.08)}):i<=52?(Ae(t,e,64,r,.075,!1),Ae(t,e,60,r+.11,.07,!1)):Ae(t,e,72,r,.055,!1)}function q(t,e,i){if(typeof window>"u"||!window.AudioContext)return;let r=typeof i=="number"&&i>=1&&i<=5&&i!==He;if(r&&typeof i=="number"&&(He=i,Ne=0),Mt=t,le)r&&vt();else{let l=le=new AudioContext;j=l.createGain(),j.gain.value=t?.65:0,j.connect(l.destination),ge=l.createGain(),ge.gain.value=.8,ge.connect(l.destination);let a=l.createDelay(.6);a.delayTime.value=.28;let c=l.createGain();c.gain.value=.22;let h=l.createBiquadFilter();h.type="lowpass",h.frequency.value=1400,ye=l.createGain(),ye.gain.value=.26,ye.connect(a),a.connect(h),h.connect(c),c.connect(a),h.connect(j),vt()}let s=le;s.resume().catch(()=>{}),j&&j.gain.setTargetAtTime(t?.65:1e-4,s.currentTime,.08),e&&ge&&ei(s,ge,e)}var Lt=new Promise((t,e)=>{let i=indexedDB.open("sicp-academy",1);i.onupgradeneeded=()=>i.result.createObjectStore("academy"),i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)});async function Ct(){let t=await Lt;return new Promise((e,i)=>{let r=t.transaction("academy").objectStore("academy").get("save");r.onsuccess=()=>e(r.result),r.onerror=()=>i(r.error)})}async function Et(t){let e=await Lt;return new Promise((i,r)=>{let s=e.transaction("academy","readwrite");s.oncomplete=()=>i(),s.onabort=()=>r(s.error),s.objectStore("academy").put(t,"save")})}function Ze(t,e){let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e],{type:"text/plain;charset=utf-8"})),i.download=t,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),5e3)}function ti(t){let e=4294967295;for(let i=0;i<t.length;i++){e^=t[i];for(let r=0;r<8;r++)e=e>>>1^(e&1?3988292384:0)}return(e^4294967295)>>>0}function Bt(t){let e=new TextEncoder,i=[],r=[],s=0,l=0;for(let[u,$]of Object.entries(t)){let k=e.encode(u),g=e.encode($),w=ti(g),L=new Uint8Array(30+k.length+g.length),S=new DataView(L.buffer);S.setUint32(0,67324752,!0),S.setUint16(4,20,!0),S.setUint16(6,2048,!0),S.setUint32(14,w,!0),S.setUint32(18,g.length,!0),S.setUint32(22,g.length,!0),S.setUint16(26,k.length,!0),L.set(k,30),L.set(g,30+k.length),i.push(L);let B=new Uint8Array(46+k.length),R=new DataView(B.buffer);R.setUint32(0,33639248,!0),R.setUint16(4,20,!0),R.setUint16(6,20,!0),R.setUint16(8,2048,!0),R.setUint32(16,w,!0),R.setUint32(20,g.length,!0),R.setUint32(24,g.length,!0),R.setUint16(28,k.length,!0),R.setUint32(42,s,!0),B.set(k,46),r.push(B),s+=L.length,l++}let a=r.reduce((u,$)=>u+$.length,0),c=new Uint8Array(22),h=new DataView(c.buffer);h.setUint32(0,101010256,!0),h.setUint16(8,l,!0),h.setUint16(10,l,!0),h.setUint32(12,a,!0),h.setUint32(16,s,!0);let m=new Uint8Array(new ArrayBuffer(s+a+22)),f=0;for(let u of[...i,...r,c])m.set(u,f),f+=u.length;return m}var v=t=>document.querySelector(t),x=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function W(t,e){let i=new DOMParser().parseFromString(e,"text/html");for(let r of Array.from(i.body.querySelectorAll("script,iframe,object,embed")))r.remove();for(let r of Array.from(i.body.querySelectorAll("*")))for(let s=r.attributes.length-1;s>=0;s--){let l=r.attributes.item(s);l&&(l.name.toLowerCase().startsWith("on")||/^\s*javascript:/i.test(l.value))&&r.removeAttribute(l.name)}t.replaceChildren(...Array.from(i.body.childNodes))}var d=(t,e,i="")=>`<button type="button" data-act="${x(t)}" class="${i}">${x(e)}</button>`,V=(t,e,i)=>`<div class="metric"><span>${i}</span> <b>${t} / ${e}</b><progress value="${t}" max="${e}"></progress></div>`,Nt,H,Z,I,ue,J,o=gt(),n=t=>ue[t]?.[o.lang]??t,Fe=t=>H.find(e=>e.id===t),ce=t=>o.lang?Fe(t).title:Z[t][0],ie=t=>H.find(e=>Object.prototype.hasOwnProperty.call(e.exercises,t)),Ee=t=>t+" \xB7 "+I[t][o.lang],nt=[1,2,3,4,5],ee=v("dialog"),ke="",Xe="local-model",Y="",b="map",y=1,p="",ze=!1,Oe="",M=0,Pe=!1,xe=!1,rt=0,et=!1,Ie={},z=me(1),Me=[],N,O=0,_t=0,G=()=>o.topic,A=()=>b==="tutorial"?"lantern."+re():b==="task"?"q"+p:b==="lesson"?"l"+G():b==="lab"&&Y?"project."+Y:b,ot=()=>b==="tutorial"?pe[re()].starter:b==="lab"&&Y?lt[Y]:b==="task"?_[p]?.[0]??"":b==="battle"?`(if (= (remainder round 3) 0)
    -12
    12)`:Z[G()][3];function E(){return o.drafts[A()]??ot()}function C(t){v("#notice").textContent=t,clearTimeout(_t),_t=window.setTimeout(()=>v("#notice").textContent="",4500)}function de(){Et(o).catch(()=>C(n("saveError")))}function te(t,e){t.includes(e)||t.push(e)}function F(t){$e++,v("#book").textContent="",b=t,Se=Te=Le=qe=!1,ke="",N=void 0,M=0,Pe=!1,xe=!1,rt=0,Ie={},ee.close(),K(),window.scrollTo(0,0)}function At(t,e="",i=!1){if(!i&&!Ye(o,t))return ee.close(),C(n("locked"));o.topic=t,y=Number(t[0]),q(o.music,0,y),p=e,ze=i,F(e&&o.read.includes(t)?"task":"lesson")}function ve(t,e=!1){At(ie(t).id,t,e)}function Ht(t){return P[t-1].find(e=>!o.mastered.includes(e))??P[t-1][0]}function ii(){document.documentElement.lang=o.lang?"en":"zh-CN",document.title=n("title"),W(v("header"),`<div class="brand"><img src="icon.svg" alt="">${n("title")}</div>
 <nav>${["map","catalog","lab","battle"].map(t=>d(t,n(t),b===t?"active":"")).join("")}</nav>
 <div class="tools">${d("mode",n(o.free?"free":"story"),"chip")}${d("lang",n("language"))}${d("tips",n(o.tips?"hide":"help"))}${d("settings","\u2699 "+n("settings"))}</div>`),W(v("footer"),[V(nt.filter(t=>P[t-1].every(e=>o.mastered.includes(e))||o.cleared.includes(t)).length,5,n("progress")),V(o.mastered.length,Object.keys(_).length,n("mastery")),V(o.read.length,H.length,n("read")),V(o.done.length,Object.keys(I).length,n("done"))].join("")+`<a href="credits.txt" target="_blank" rel="noopener">${n("credit")} \u2197</a>`)}var Se=!1,Te=!1,Le=!1,qe=!1;function Pt(){let t=(e,i="")=>`<section class="guidance" aria-live="polite">
 <b>\u2726 ${n("guide")}</b><p>${x(n(e))}</p>${i}</section>`;if(!o.tips)return"";if(b==="map")return Q(o,y)?P[y-1].every(e=>o.mastered.includes(e))||o.cleared.includes(y)?_e.some(e=>!o.mastered.includes(e)&&!o.cleared.includes(Number(e[0])))?t("mapDone",d("next",n("next"))):t("victory",d("battle",n("battle"))):t(Ue()?"first":"mapTip"):t("locked",d("next",n("next")));if(b==="lab")return t("explore");if(b==="battle")return z.hp?z.foe?t("fight",d("guard",n("applyHint"))):t("victory"):t("defeat",d("guard",n("applyHint")));if(b==="lesson"){let e=p||Object.keys(Fe(G()).exercises)[0];return t(e?"startTip":"doneTip",e?d("practiceNow:"+e,n("skipToTask"),"primary"):"")}return o.done.includes(p)?t("moveOn",d("next",n("next")+" \u2192","primary")):p==="1.5"?Se?Te?t("tryPredict"):t("tryNormal",d("normal",n("normal"),"primary")):t("tryEager",d("eager",n("eager"),"primary")):_[p]?t(ue["tip"+p]?"tip"+p:_[p][1]?"tipCode":"tipData",d("hint",n("nextHintBtn"))):t("write")}function ni(){return`<svg viewBox="0 0 320 96" class="duel-art" aria-hidden="true">
  <path d="M0 84L160 56 320 84V96H0Z" fill="#5fb977"/>
  <g fill="#fde68a"><circle cx="42" cy="48" r="10"/><path d="M55 68l12-37 2 1-11 39z"/></g>
  <path d="M23 79l17-28 17 28zM23 44l23-33 1 12 12 21Z" fill="#e05a5a" stroke="#ffd97d" stroke-width="1.5"/>
  <g stroke="#ffffff" stroke-width="2" fill="#3a86a8">
   <path d="M250 75l-9-34-14-18 28 9 15-14 13 14 26-9-13 18-9 34-18 9z"/>
   <path d="M246 45l16 6-3 4zM291 45l-16 6 3 4z" fill="#ffe066"/>
  </g>
  <path class="bolt" d="M66 29l3 9 10 3-10 3-3 9-3-9-10-3 10-3z" fill="#f59e0b"/>
 </svg>`}var pe,T=0,U=-1,fe="",ne,$e=0,re=()=>U>=0?oe[U]:o.tutorial.current,st=()=>o.tutorial.levels.filter(t=>t===3).length,Ue=()=>y===1&&!o.free&&!o.mastered.includes("1.1")&&!o.cleared.includes(1)&&st()<8;function ri(){let t=st(),e=Ue(),i=t===8?"tourReview":o.tutorial.levels.some(Boolean)?"tourResume":"tourStart";return`<div class="tour-entry">
  ${V(t,8,n("lanterns"))}
  ${d("tour",n(i)+" \u2192",e?"primary cue":"")}
  ${d("quiz",n("diagnose"))}
 </div>`}function be(t,e=-1,i=!1){e<0&&(o.tutorial.current=t,o.topic="1.1."+(t+1)),y=1,U=e,T=e>=0||i?0:o.tutorial.levels[t],fe="",ne=void 0,F("tutorial")}function oi(){let t=re();return`<div class="lanterns">${pe.map((i,r)=>`<button data-act="light:${r}" class="lamp ${o.tutorial.levels[r]===3?"lit":""}" aria-label="${x(ce("1.1."+(r+1)))}" aria-current="${t===r?"step":"false"}">
 <svg viewBox="0 0 32 42" aria-hidden="true"><path d="M13 8V6a3 3 0 0 1 6 0v2M5 15l11-8 11 8-3 18H8Z" stroke="currentColor" stroke-width="2" fill="none"/><path d="M3 15h26M6 34h20M11 37h10" stroke="currentColor" stroke-width="3"/><path class="flame" d="M16 17q11 13 0 14-10-1 0-14"/></svg>
 ${r+1}</button>`).join("")}</div><small>${n("routeHelp")}</small>`}function Ot(t){let e=Be(t,o.lang),i=e.ok?"ok":e.extraClose>0?"err":"warn",r=e.ok?"\u2713":"\u26A0";return`<div id="bracket-pill" class="bracket-pill ${i}" aria-live="polite">${r} ${x(e.message)}</div>`}function It(t){return t.length?`<div class="chip-bar"><small>${x(n("chipsLabel"))}</small>${t.map((e,i)=>`<button type="button" class="code-chip" data-chip="${i}">${x(e)}</button>`).join("")}</div>`:""}var D=[];function si(){let t=re(),e=pe[t],i="1.1."+(t+1),r=U>=0,s=ne,l=s?.ok,a=T===3||T===2&&l,c=r?n("diagnose")+" \xB7 "+(U+1)+" / "+oe.length:n("tour")+" \xB7 "+i,h=["predict","imitate","create"].map((g,w)=>`<li class="${w<T||l&&w===T?"past":w===T?"here":""}">${w<T||l&&w===T?"\u2713":w+1} ${n(g)}</li>`).join(""),m="",f="";if(s){let g=s.message==="why"?e.why[o.lang]:s.message==="explain"?e.explain[o.lang]:n(s.message),w=s.input?`<code>${x(s.input)}</code> \xB7 ${n("expected")} ${x(s.expected)}<br>`:"";m=`<section role="status" class="remark ${l?"success":"retry"}"><b>${l?"\u2713":"\u21BA"} ${n(T===2&&l?"crystal":l?"correct":r?"notYet":"tryAgain")}</b>
    ${T===2&&l?"":`<p>${T===0?x(n("answered")+" \xB7 "+fe)+"<br>":""}${w}${s.actual?n("actual")+" \xB7 <code>"+x(s.actual)+"</code>":""}</p><p>${x(g)}</p>`}
    ${!l&&t>0&&!r?d("light:"+(t-1),n("recap")+" \xB7 "+ce("1.1."+t)):""}</section>`}if(r&&s)l?U<oe.length-1?f=d("quizNext",n("continueStep")+" \u2192","primary cue"):f=`<p>${n("ready")}</p>${d("exercise:1.1",n("chooseTask")+" 1.1 \u2192","primary cue")}`:f=d("light:"+t,n("goReview"),"primary cue");else if(a||T===2&&l){let g=We(o.tutorial);f=g<0?`<p>${n("completeTour")}</p>${d("exercise:1.1",n("chooseTask")+" 1.1 \u2192","primary cue")}`:d("light:"+g,n("oneMore")+" \xB7 "+ce("1.1."+(g+1))+" \u2192","primary cue")}else l&&(f=d("tourNext",n("continueStep")+" \xB7 "+n(T===0?"imitate":"create")+" \u2192","primary cue"));let u=e.diagram?se(e.diagram,o.lang):"",$=`<article class="tutor"><div class="eyebrow">${c}</div>
 <h2>${x(ce(i))}</h2>
 ${r?"":`<ol class="stages">${h}</ol>`}
 <div class="mentor"><img src="professor.svg" alt=""><b>${n("prof")}</b></div>
 <p>${x(r?n("diagnosticIntro"):e.intro[o.lang])}</p>
 ${r?"":u}
 ${r||T===0?"":`<details class="review" ${T===1?"open":""}><summary>${n("exampleSteps")}</summary><pre>${x(e.demo)}</pre><p>${x(e.why[o.lang])}</p></details>`}
 ${oi()}
 <div class="row">${d("exercise:1.1",n("chooseTask")+" 1.1")}${r?d("tour",n("tourStart")):d("quiz",n("diagnose"))}</div>
 </article>`,k="";if(D=[],T<2){let g=T===0,w=(g?e.predict:e.options).map((S,B)=>`<button class="${fe===S?l?"hit":"miss":""}" data-act="pick:${B}" ${l||r&&s?"disabled":""}>${x(S)}</button>`).join(""),L=g?x(e.demo):x(e.practice).replace("_","<mark>"+x(fe||"_")+"</mark>");k=`<h3>${g?n("guessValue"):n("chooseRune")+" "+e.goal}</h3>
   <pre class="demo">${L}</pre>
   <div class="picks ${f?"":"cue"}">${w}</div>`}else{D=e.chips??[];let g=e.cases.map(([S,B,R])=>`<code>${e.call?"("+S+" "+B+")":S+" = "+B} \u2192 ${R}</code>`).join(""),w=e.setup?"<pre>"+x(e.setup)+"</pre>":"",L=`<section class="hint-panel">
      <div class="hint-head"><b>\u2726 ${n("hintLadder")}</b><span class="hint-free">${n("hintFreeBadge")}</span></div>
      <div class="row">${d("hint",M<3?n("nextHintBtn")+" ("+M+"/3)":n("hideHintsBtn"))}</div>
      ${M>=1?`<div class="hint-step"><span class="hint-badge">${n("hintLevel2")}</span><p>${x((e.steps??e.hint)[o.lang])}</p></div>`:""}
      ${M>=2?`<div class="hint-step"><span class="hint-badge">${n("hintLevel3")}</span><pre>${x(e.skeleton||e.solution)}</pre><p>${x(e.hint[o.lang])}</p>${e.skeleton?d("fillTutSkeleton",n("fillSkeleton"),"active"):""}</div>`:""}
      ${M>=3?`<div class="hint-step"><span class="hint-badge">${n("hintLevel4")}</span><pre>${x(e.solution)}</pre><p>${x((e.walkthrough??e.why)[o.lang])}</p><small>${n("reveal")}</small></div>`:""}
    </section>`;k=`<h3>${n("writeSpell")}</h3><p>${x(e.prompt[o.lang])}</p>${w}
   <small>${n("testInputs")}</small><div class="samples">${g}</div>
   ${a?`<pre class="demo">${x(E())}</pre>`:`<small>${e.starter?n("fillBlank"):n("writeHere")}</small>
   ${Ot(E())}
   <textarea id="code" spellcheck="false" maxlength="10000" aria-label="Scheme" placeholder="${n("writeHere")}">${x(E())}</textarea>
   ${It(D)}
   <div class="row">${d("checkSpell",n("testSpell"),l?"":"primary cue")}</div>
   ${L}`}`}return $+`<article class="spell-practice">${k}<div id="feedback" aria-live="polite">${m}${f}</div>
 ${a?d("repeat",n("reviewStep")):""}</article>`}async function Rt(t){if(he||b!=="tutorial"||T>2||U>=0&&ne)return;let e=re(),i=pe[e],r=t===void 0?E():(T===0?i.predict:i.options)[t],s=++$e;he=!0,v("#feedback").textContent=n("loading");try{let l=await ct(i,T,r,a=>Ft(a,!1));if(s!==$e||b!=="tutorial")return;if(ne=l,fe=r,U<0&&l.ok){let a=o.tutorial;a.levels[e]=Math.max(a.levels[e],T+1)}K(),q(o.music,o.sfx?l.ok?81:48:0,y),v("#feedback").scrollIntoView?.({block:"nearest"})}catch(l){s===$e&&(v("#feedback").textContent=String(l))}finally{he=!1}}function ai(){v("canvas").dataset.year=String(y),W(v("#markers"),we.map(([r,s],l)=>`<div style="left:${r}%;top:${s}%">${d("year:"+(l+1),(Q(o,l+1)?l+1+"  ":"\u25C7 ")+n("gate"+(l+1)),y===l+1?"chosen":"")}</div>`).join("")+we.map(([r,s],l)=>'<button class="building" aria-label="'+n("gate"+(l+1))+'" style="left:'+r+"%;top:"+(s-5)+'%" data-act="year:'+(l+1)+'"></button>').join("")+'<span class="maphelp">'+n("select")+"</span>");let t=Ht(y),e=P[y-1],i=nt.every(r=>P[r-1].every(s=>o.mastered.includes(s))||o.cleared.includes(r));W(v("aside"),`<div class="eyebrow">\u2726 ${n("year")} 0${y} / 05</div>
 <h1>${n("gate"+y)}</h1><h3>${ce(String(y))}</h3><p>${n(i?"graduated":"story"+y)}</p>
 ${V(e.filter(r=>o.mastered.includes(r)).length,e.length,n("main"))}
 ${Pt()}${y===1?ri():""}<div class="quest">${Q(o,y)?`<b>${n("task")} ${x(Ee(t))}</b>${d("exercise:"+t,n("study")+"   \u2192",Ue()?"":"primary")}`:n("locked")}</div>
 <div class="row">${d("shelf:"+y,n("choose"))}${d("exam",n("skip"))}${d("battle",n("battle"))}</div>
 <small>\u2727 ${n("stone")} \xD7 ${o.wins.length}</small>`)}function at(t){W(ee,`<div class="dialogTop">${d("close","\xD7  "+n("close"))}</div>`+t),ee.open||ee.showModal()}function li(){let t=ae(J,b==="task"?ie(p).id:G(),b==="task"?p:""),e=t.cards.map(i=>`<div class="hint-step">
        <h3>${x(i.title[o.lang])}</h3>
        <p>${x(i.body[o.lang])}</p>
        ${i.code?`<pre>${x(i.code)}</pre>`:""}
        ${i.callout?`<div class="magic-rule">\u2726 ${x(i.callout[o.lang])}</div>`:""}
      </div>`).join("");at(`<h2>${n("cheatSheet")} \xB7 ${x(t.title[o.lang])}</h2>
    ${se(t.diagram,o.lang)}
    ${e}`)}function Je(t=0){let e=o.parentMode||et;at(`<h2>${n("catalog")}</h2>
  <div class="row">${d("catalog",n("all"))}${nt.map(s=>d("shelf:"+s,n("year")+" "+s,s===t?"active":"")).join("")}</div>
  <div class="row">${!t||t===1?d("tour",n("tour")+" \xB7 1.1","active"):""}${d("toggleVault:"+t,n(e?"kidShelfOnly":"showFullVault"))}</div>
  <input id="search" type="search" placeholder="${n("search")}"><div id="entries"></div>`);let i=v("#search");function r(){let s=i.value.toLowerCase().trim();W(v("#entries"),H.filter(l=>!t||Number(l.id[0])===t).map(l=>{let a=!s||[l.id,l.title,Z[l.id][0]].join(" ").toLowerCase().includes(s),c=Object.keys(l.exercises).filter(h=>!e&&!_[h]?!1:a||[h,...I[h].slice(0,2)].join(" ").toLowerCase().includes(s));return!c.length&&(!e||!a)?"":`<div class="entry">${d("lesson:"+l.id,(Ye(o,l.id)?o.read.includes(l.id)?"\u2713 ":"":"\u25C7 ")+l.id+" "+ce(l.id),"link")}
    ${c.map(h=>{let m=Re(h);return d("exercise:"+h,(o.done.includes(h)?"\u2713 ":"")+"["+n(m)+"] "+Ee(h),"sub")}).join("")}</div>`}).join("")||n("noMatch"))}i.oninput=r,r()}function jt(){at(`<h2>${n("settings")}</h2>
  <div class="row">${d("music",n("music")+" \xB7 "+n(o.music?"on":"off"))}${d("sound",n("sound")+" \xB7 "+n(o.sfx?"on":"off"))}</div>
  <div class="row">${d("export",n("export"))}${d("import",n("import"))}<input id="file" hidden type="file" accept=".json"></div>
  <div class="parent-card">
    <div class="row">${d("parentMode",n("parentMode")+" \xB7 "+n(o.parentMode?"on":"off"),o.parentMode?"active":"")}</div>
    <small>${n("parentModeDesc")}</small>
  </div>
  ${o.parentMode?`<label>${n("endpoint")}<input id="endpoint" type="url" value="${x(Oe)}" placeholder="http://localhost:1234/v1/chat/completions"></label>
         <label>${n("model")}<input id="model" value="${x(Xe)}"></label>
         <p>${n("privacy")}</p>`:""}`);let t=document.querySelector("#endpoint");t&&(t.oninput=i=>Oe=i.target.value.trim());let e=document.querySelector("#model");e&&(e.oninput=i=>Xe=i.target.value.trim()),v("#file").onchange=async i=>{let r=i.target.files?.[0];if(r)try{if(r.size>2e7)throw Error();let s=Ve(JSON.parse(await r.text()),H);if(!confirm(n("replace")))return;o=s,y=Number(o.topic[0]),z=me(y),Me=[],F("map")}catch{C(n("invalid"))}}}function qt(t,e=!1){if(!o.parentMode)return"";let i=e?ie(t).exercises[t]:Fe(t).reading,r=o.reader===0?"":'<pre lang="en">'+x(i)+"</pre>",s=o.reader===1?"":'<pre lang="zh-CN">'+ft(Nt,t,e,x)+"</pre>";return`<details id="reading" ${o.depth===2?"open":""}>
 <summary>${n(e?"source":"reader")} \xB7 ${n(["zh","en","both"][o.reader])}</summary>
 <div class="row" aria-label="${n("menu")}">${["en","zh","both"].map((l,a)=>d("reader:"+[1,0,2][a],n(l),[1,0,2][a]===o.reader?"active":"")).join("")}</div>
 ${s?"<small>"+n("machineNote")+"</small>":""}
 <div class="pages">${r}${s}</div></details>`}function ci(){return'<div class="choices"><b>'+n("idea")+"</b>"+wt(p,I).map(t=>d("idea:"+t,I[t][2+o.lang],ke===t?t===p?"hit":"miss":"")).join("")+(ke?"<p>"+n(ke===p?"right":"wrong")+"</p>":"")+"<small>"+n("openGrade")+"</small></div>"}function di(){let t=Fe(G()),e=ae(J,t.id,p),i=Math.max(0,Math.min(e.cards.length-1,rt)),r=e.cards[i],s=H[H.indexOf(t)+1],l=H[H.indexOf(t)-1],a=p?[p]:Object.keys(t.exercises),c=e.cards.map((f,u)=>`<button type="button" class="story-dot ${u===i?"here":""}" data-act="card:${u}">${u+1} / ${e.cards.length}</button>`).join(""),h=e.warmups.map((f,u)=>{let $=e.id+":"+u,k=Ie[$],g=k===f.answer,w=f.kind==="fill"?x(f.code).replace("_","<mark>"+x(k||"_")+"</mark>"):x(f.code);return`<div class="warmup-box">
        <h3>\u2726 ${n("warmupTitle")} (${u+1}/${e.warmups.length})</h3>
        <p>${x(f.prompt[o.lang])}</p>
        <pre>${w}</pre>
        <div class="warmup-picks">${f.options.map((L,S)=>`<button type="button" data-act="warmup:${u}:${S}" class="${k===L?L===f.answer?"hit":"miss":""}">${x(L)}</button>`).join("")}</div>
        ${k?`<div class="warmup-msg ${g?"ok":"no"}">${g?"\u2713 ":"\u21BA "}${x((g?f.rightMsg:f.wrongMsg)[o.lang])}</div>`:""}
      </div>`}).join(""),m=e.warmups.length>0&&e.warmups.every((f,u)=>Ie[e.id+":"+u]===f.answer);return`<div class="eyebrow">${n("storyCards")} \xB7 ${t.id}</div>
  <h1>${x(e.title[o.lang])}</h1>
  <p>${x(e.story[o.lang])}</p>

  <section class="story-deck">
    <div class="story-dots">${c}</div>
    <div class="story-card">
      <h3>${x(r.title[o.lang])}</h3>
      <p>${x(r.body[o.lang])}</p>
      ${r.diagram?se(r.diagram,o.lang):""}
      ${r.code?`<pre>${x(r.code)}</pre>`:""}
      ${r.callout?`<div class="magic-rule">\u2726 ${x(r.callout[o.lang])}</div>`:""}
    </div>
    <div class="story-nav">
      ${i>0?d("card:"+(i-1),n("prevCard")):"<span></span>"}
      ${i<e.cards.length-1?d("card:"+(i+1),n("nextCard"),"active"):a.length?d("practiceNow:"+a[0],n("chooseTask")+" "+a[0]+" \u2192","primary"):""}
    </div>
  </section>

  ${h}
  ${m?`<div class="warmup-msg ok">\u2605 ${n("warmupDone")}</div>`:""}

  ${t.id.startsWith("1.1.")?`<div class="row">${d("light:"+(Number(t.id.slice(4))-1),n("tour")+" \xB7 "+t.id)}</div>`:""}
  ${qt(t.id)}

  <hr><h3>${p?n("task")+" "+p:n("tasks")}</h3>
  ${a.length?`<div class="row">${a.map(f=>d("practiceNow:"+f,n(Re(f))+" \xB7 "+Ee(f),"primary")).join("")}</div>`:"<p>"+n("noTasks")+"</p>"}
  <div class="row">${l?d("lesson:"+l.id,"\u2190 "+n("previous")):""}${s?d("lesson:"+s.id,n("nextLesson")+" \u2192"):""}</div>`}function fi(){let t=ie(p),e=I[p],i=_[p],r=je(J,p,t.id,Z,I,ue);D=r.chips;let s=ae(J,t.id,p);return`<div class="eyebrow">${n(Re(p))} \xB7 ${n("task")} ${p}</div>
  <h2>${x(e[o.lang])}</h2>
  ${ze?"<p>"+n("exam")+"</p>":""}
  <div class="row">
    ${d("cheatsheet","\u{1F4D6} "+n("cheatSheet"),"cheatsheet-btn")}
    ${d("review","\u2190 "+n("review"))}
  </div>
  <p>${x(r.story[o.lang])}</p>
  ${se(s.diagram,o.lang)}
  ${qt(p,!0)}
  ${p==="1.5"?`<pre>${Ge}</pre><div class="row">${d("eager",n("eager"),Se?"active":"")}${d("normal",n("normal"),Te?"active":"")}</div>`:""}
  ${p==="1.5"&&Se&&Te?`<h3>${n("guess")}</h3><div class="row">${["0 / loop","loop / 0","0 / 0"].map((l,a)=>d("guess:"+a,l)).join("")}</div>`:""}
  ${i?.[1]?`<details open><summary>${n("test")}</summary><pre>${x(i[1])}</pre><small>${n("check")}</small></details>`:""}

  <section class="hint-panel">
    <div class="hint-head">
      <b>\u2726 ${n("hintLadder")}</b>
      <span class="hint-free">${n("hintFreeBadge")}</span>
    </div>
    <div class="row">
      ${d("hint",M<4?n("nextHintBtn")+" ("+M+"/4)":n("hideHintsBtn"),M===0?"active":"")}
      ${M>0?d("hintReset",n("hideHintsBtn")):""}
    </div>
    ${M>=1?`<div class="hint-step"><span class="hint-badge">${n("hintLevel1")}</span><p>${x(r.story[o.lang])}</p></div>`:""}
    ${M>=2?`<div class="hint-step"><span class="hint-badge">${n("hintLevel2")}</span><p>${x(r.steps[o.lang])}</p></div>`:""}
    ${M>=3?`<div class="hint-step"><span class="hint-badge">${n("hintLevel3")}</span><pre>${x(r.skeleton)}</pre><p>${x(r.skeletonNote[o.lang])}</p>${d("fillSkeleton",n("fillSkeleton"),"active")}</div>`:""}
    ${M>=4?`<div class="hint-step"><span class="hint-badge">${n("hintLevel4")}</span><p>${x(r.walkthrough[o.lang])}</p>${i&&it[p]?`<pre>${x(it[p])}</pre><small>${n("reveal")}</small>`:""}</div>`:""}
  </section>

  ${o.parentMode&&(p==="5.51"||p==="5.52")?d("external",n("external"),"primary"):""}
  ${i?"":ci()}
  ${o.parentMode&&Oe?d("tutor",n("ai")):""}<div id="reply"></div>
  ${o.done.includes(p)?`<p>\u2605 ${n("done")}</p>${d("next",n("next")+" \u2192","primary")}`:""}`}function hi(){let t=!z.hp||!z.foe;return D=[`(if (= (remainder round 3) 0)
    -12
    12)`,"12","-12","round","stone"],`<div class="eyebrow">${n("battle")} \xB7 ${n("round")} ${z.round}</div><h1>${n("gate"+y)}</h1>
  ${ni()}${V(z.hp,24,n("health"))}${V(z.foe,me(y).foe,n("enemy"))}
  <p><b>${n("incoming")}: ${z.round%3===0?"12 \u26A1":3+y}</b>\u3000\u2727 ${n("stone")} \xD7 ${o.wins.length}</p>
  ${se("duel-shield",o.lang)}
  <section class="hint-panel">
    <div class="hint-head"><b>\u2726 ${n("duelGuide")}</b><span class="hint-free">${n("hintFreeBadge")}</span></div>
    <p>1) ${x(n("duelHint1"))}</p>
    <p>2) ${x(n("duelHint2"))}</p>
    <div class="row">${d("guard",n("applyHint"),"active")}</div>
  </section>
  ${t?`<h2>${n(z.hp?"won":"lost")}</h2>`:""}
  ${d("again",n("again"))}<hr>
  ${Me.map((e,i)=>d("replay:"+i,n("replay")+" "+(i+1)+" \xB7 "+e.state)).join("")}
  <pre id="playback"></pre>`}function xi(){return D=["(+ _ _)","(* _ _)",`(define (_ x)
  _)`,"(if (= _ _) _ _)","(map _ _)"],`<div class="eyebrow">S C H E M E \xB7 ${n("lab")}</div><h1>${n("collection")}</h1>
 <p>${n("labHelp")}</p>
 <div class="row">${["",...Object.keys(lt)].map(t=>d("template:"+t,n(t||"lab"),Y===t?"active":"")).join("")}</div>
 <div class="row">${d("blank",n("blank"))}${d("example",n("example"))}</div>
 ${Object.keys(o.inventory).map(t=>`<div class="row">${d("load:"+t,t)}${d("merge:"+t,n("combine"))}</div>`).join("")}`}function ui(){let t=b==="battle",e=b==="task";return b==="lesson"&&(D=je(J,p||"1.1",G(),Z,I,ue).chips),`<div class="eyebrow">\u2726 ${n(b==="lesson"?"demo":"code")}</div>
  ${Ot(E())}
  <textarea id="code" spellcheck="false" maxlength="200000" aria-label="Scheme" placeholder="${n("draft")}">${x(E())}</textarea>
  ${It(D)}
  <div class="row">${d("run","\u25B6 "+n(t?"preview":"run"),"active")}${d("debug",n("debug"))}
  ${e?_[p]?d("submit",n("submit"),"primary"):d("mark",n("mark"),"primary"):""}
  ${t&&z.hp&&z.foe?d("cast",n("cast"),"primary"):""}
  ${d("reset",n("reset"))}${t?"":d("order",n(xe?"normal":"eager"))}</div>
  <div id="trace"></div>
  <div class="row">${d("save",n("save"))}${d("codeExport",n("projectFile"))}</div>
  ${t?Object.keys(o.inventory).map(i=>d("load:"+i,i)).join(""):""}`}function Ce(){let t=v("#trace");if(!t)return;let e=N;if(!e){t.textContent="";return}qe&&O<e.frames.length-1?t.classList.add("debugging"):t.classList.remove("debugging");let i="";if(e.error||Le&&b==="task"){let s=pt({error:e.error,actual:e.value,expected:b==="task"?_[p]?.[2]:void 0,source:E()},o.lang);i=`<div class="doctor-box" role="status">
      <b>\u{1FA7A} ${x(s.title)}</b>
      <p>${x(s.body)}</p>
      <p><b>\u2192</b> ${x(s.suggestion)}</p>
    </div>`}W(t,`${qe&&O<e.frames.length-1?"<p>"+n("dbgTip")+"</p>":""}
  <pre class="output">${n("result")}\u3000${x(e.output+(e.error||e.value))}\u3000\xB7\u3000${e.steps} ${n("step")}</pre>
  ${i}
  ${e.frames.length?`<small>${n("trace")} ${e.steps>300?n("truncated"):""}</small>
  <div class="row">${d("prevStep","\u25C0")}<input id="slider" type="range" min="0" max="${e.frames.length-1}" value="${O}" aria-label="${n("step")}">${d("nextStep","\u25B6")}</div><pre id="frame"></pre>`:""}`);let r=document.querySelector("#slider");if(r){let s=()=>{O=Number(r.value);let[l,a]=e.frames[O].split("   |  ");W(v("#frame"),`<small>${O+1} / ${e.frames.length}</small>   ${x(l)}${a?'<span class="locals">'+n("watch")+" \xB7 "+x(a)+"</span>":""}`),O===e.frames.length-1&&t.classList.remove("debugging")};r.oninput=s,s()}}function tt(t){let e=document.querySelector("#bracket-pill");if(!e)return;let i=Be(t,o.lang);e.className="bracket-pill "+(i.ok?"ok":i.extraClose>0?"err":"warn"),e.textContent=(i.ok?"\u2713 ":"\u26A0 ")+i.message}function pi(t){let e=document.querySelector("#code");if(!e)return;let i=e.value,r=e.selectionStart??i.length,s=e.selectionEnd??i.length;if(r===s){let h=i.indexOf("_");h>=0&&!t.includes("_")&&(r=h,s=h+1)}let l=i.slice(0,r)+t+i.slice(s);e.value=l,o.drafts[A()]=l;let a=t.indexOf("_"),c=a>=0?r+a:r+t.length;e.focus(),e.setSelectionRange(c,a>=0?c+1:c),N=void 0,tt(l),Ce(),de()}function K(){let t=document.querySelector("#reading")?.open;if(ii(),v("#campus").hidden=b!=="map",v("#book").hidden=b==="map",b==="map")v("#book").textContent="",ai();else if(b==="tutorial"){W(v("#book"),si());let e=document.querySelector("#code");e&&(e.oninput=()=>{$e++,ne=void 0,v("#feedback").textContent="",o.drafts[A()]=e.value,tt(e.value),de()})}else{let e=b==="lesson"?di():b==="task"?fi():b==="battle"?hi():xi();W(v("#book"),`<article>${Pt()}${e}</article><article>${ui()}</article>`),t&&v("#reading")&&(v("#reading").open=!0);let i=document.querySelector("#code");i&&(i.oninput=()=>{o.drafts[A()]=i.value,N=void 0,tt(i.value),Ce(),de()}),Ce()}de()}function Ft(t,e){return new Promise(i=>{let r=new Worker("worker.js"),s=a=>{clearTimeout(l),r.terminate(),i(a)},l=setTimeout(()=>s({error:n("slow"),frames:[],steps:0,value:"",output:""}),2200);r.onmessage=a=>s(a.data),r.onerror=a=>s({error:a.message,frames:[],steps:0,value:"",output:""}),r.postMessage({source:t,normal:e})})}function Ut(t){te(o.done,p),t&&(te(o.mastered,p),ze&&te(o.cleared,y)),K(),C(n(t?"pass":"saved")),q(o.music,o.sfx?81:0,y)}var he=!1;async function mi(t){if(he)return;let e=t==="submit",i=t==="cast",r=t==="eager"||t==="normal",s=o,l=A(),a=E(),c=z;(r||i||e)&&(xe=t==="normal");let h=r?Ge:b==="battle"?`(define round ${z.round}) (define hp ${z.hp}) (define foe ${z.foe}) (define stone ${o.wins.length})
${a}`:a+(e?`
`+_[p][1]:"");he=!0,v("#trace").textContent=n("loading");try{let m=await Ft(h,xe&&!e&&b!=="battle");if(s!==o||A()!==l||E()!==a||c!==z)return;if(N=m,O=0,qe=t==="debug",Le=!1,t==="eager"&&(Se=!0),t==="normal"&&(Te=!0),e){if(!m.error&&mt(p,m.value))return Ut(!0);Le=!0,M=Math.max(1,M),C(n("fail"))}if(!m.error&&b==="lesson"&&ut(a,ot())){for(let f of G().split(".").map((u,$,k)=>k.slice(0,$+1).join(".")))te(o.read,f);p&&C(n("chooseTask"))}if(!m.error&&i&&z.hp&&z.foe)try{z=yt(z,y,m.value),Me.push({source:h,result:m,state:m.value+" \u2192 "+z.hp+" / "+z.foe}),z.foe||te(o.wins,y),q(o.music,o.sfx?76:0,y)}catch{C(n("badSpell"))}K()}catch(m){C(String(m))}finally{he=!1}}async function gi(){try{let t=new URL(Oe);if(t.protocol!=="https:"&&!(t.protocol==="http:"&&["localhost","127.0.0.1","[::1]"].includes(t.hostname)))throw Error();if(!confirm(n("consent")+" "+t.href+" ?"))return;let e=v("#reply");e.textContent=n("loading");let i=await fetch(t,{method:"POST",credentials:"omit",redirect:"error",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:Xe,messages:[{role:"system",content:"Offer one kid-friendly (age 10) SICP hint without the full answer. Use "+(o.lang?"English":"Simplified Chinese")},{role:"user",content:Ee(p)+`
`+E()}]})});if(!i.ok)throw Error();e.textContent=(await i.json()).choices[0].message.content}catch{C(n("offline"))}}function yi(){let t={...Dt,"exercise.txt":Ee(p)+`
`+ie(p).exercises[p]+`
`+I[p][o.lang+2],"draft.txt":E()},e=document.createElement("a");e.href=URL.createObjectURL(new Blob([Bt(t)],{type:"application/zip"})),e.download="sicp-"+p+".zip",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)}function wi(){let t=_e.find(e=>!o.mastered.includes(e)&&!o.cleared.includes(Number(e[0])));t?ve(t):F("map")}function Qe(t){let e=t.split(":"),i=e[0],r=e[1]??"",s=e[2]??"";i==="music"&&(o.music=!o.music),i==="sound"&&(o.sfx=!o.sfx);let l=i==="year"?Number(r):y;switch(q(o.music,o.sfx?66:0,l),i){case"tour":{let a=o.tutorial;return be(a.levels[a.current]===3&&st()<8?We(a):a.current)}case"light":return be(Number(r));case"repeat":return be(re(),-1,!0);case"quiz":return be(oe[0],0);case"quizNext":return be(oe[U+1],U+1);case"pick":return void Rt(Number(r));case"checkSpell":return void Rt();case"tourNext":T++,fe="",ne=void 0,M=0,window.scrollTo(0,0);break;case"card":rt=Number(r);break;case"warmup":{let a=ae(J,G(),p),c=Number(r),h=Number(s),m=a.warmups[c];if(!m)break;let f=m.options[h];Ie[a.id+":"+c]=f,f===m.answer?(te(o.warmups,a.id+":"+c),q(o.music,o.sfx?81:0,y)):q(o.music,o.sfx?48:0,y);break}case"practiceNow":{let a=ie(r).id;for(let c of a.split(".").map((h,m,f)=>f.slice(0,m+1).join(".")))te(o.read,c);return o.topic=a,y=Number(a[0]),q(o.music,0,y),p=r,F("task")}case"cheatsheet":return li();case"fillSkeleton":{let a=je(J,p,ie(p).id,Z,I,ue);o.drafts[A()]=a.skeleton,N=void 0,C(n("skeletonLoaded"));break}case"fillTutSkeleton":{let a=pe[re()];a.skeleton&&(o.drafts[A()]=a.skeleton,ne=void 0,C(n("skeletonLoaded")));break}case"parentMode":return o.parentMode=!o.parentMode,de(),jt();case"toggleVault":return et=!et,Je(Number(r)||0);case"map":case"lab":return F(i);case"tips":o.tips=!o.tips;break;case"guard":o.drafts.battle=`(if (= (remainder round 3) 0)
    -12
    12)`,N=void 0;break;case"guess":o.drafts[A()]=["(list 0 'loop)","(list 'loop 0)","(list 0 0)"][Number(r)],N=void 0,Le=!1;break;case"catalog":return Je();case"shelf":return Je(Number(r));case"settings":case"music":case"sound":return de(),jt();case"close":return ee.close();case"lang":o.lang=o.lang?0:1;break;case"mode":return o.free=!o.free,ze=!1,F("map");case"year":y=Number(r);break;case"exam":return Q(o,y)?ve(P[y-1].slice(-1)[0],!0):C(n("end"));case"lesson":return At(r);case"reader":o.reader=Number(r),K(),v("#reading").open=!0;return;case"depth":o.depth=Number(r),K(),v("#reading")&&(v("#reading").open=o.depth===2);return;case"exercise":return ve(r);case"practice":return ve(r,ze);case"review":return F("lesson");case"next":return wi();case"reset":if(o.drafts[A()]&&E()!==ot()&&!confirm(n("replaceCode")))return;delete o.drafts[A()],N=void 0;break;case"idea":ke=r,r!==p&&(M=Math.max(1,M)),q(o.music,o.sfx?r===p?81:48:0,y);break;case"answer":Pe=!Pe;break;case"hint":{M=M>=(b==="tutorial"?3:4)?0:M+1;break}case"hintReset":M=0;break;case"mark":if(!E().trim())return C(n("notReady"));if(M<4&&!Pe){M=4,C(n("compare"));break}return Ut(!1);case"tutor":return void gi();case"order":xe=!xe,N=void 0;break;case"debug":case"submit":case"run":case"cast":case"normal":case"eager":return void mi(i);case"prevStep":case"nextStep":return O=Math.max(0,Math.min((N?.frames.length||1)-1,O+(i==="prevStep"?-1:1))),Ce();case"save":{if(!E().trim())return;let a=prompt(n("name"),"spell-"+(Object.keys(o.inventory).length+1))?.trim();if(!a)return;if(!/^[\p{L}\p{N} _.-]{1,80}$/u.test(a)||a in Object.prototype)return C(n("savedName"));if(Object.prototype.hasOwnProperty.call(o.inventory,a)&&!confirm(n("replace")))return;o.inventory[a]=E(),C(n("saved"));break}case"template":return Y=r,F("lab");case"blank":case"load":case"merge":case"example":b==="lab"&&Y&&i!=="merge"&&(Y=""),o.drafts[A()]=i==="blank"?"":i==="example"?Z[G()][3]:(i==="merge"?E()+`
`:"")+o.inventory[r],N=void 0;break;case"battle":case"again":return Q(o,y)?(z=me(y),Me=[],F("battle")):C(n("locked"));case"replay":{let a=Me[Number(r)];N=a.result,O=0,Ce(),v("#playback").textContent=a.source;return}case"export":return Ze("academy.json",JSON.stringify(o));case"import":return v("#file").click();case"codeExport":return Ze(A()+".scm",E());case"external":return yi()}K()}var lt,Dt,it;async function bi(){[H,Z,I,ue,Dt,it,Nt,pe,J]=await Promise.all(["book","lessons","exercises","labels","kit","solutions","zh","tutorial","kids"].map(async t=>(await fetch(t+".json")).json())),lt=dt(H);try{let t=await Ct();t&&(o=Ve(t,H))}catch{C(n("saveError"))}y=Number(o.topic[0]),document.addEventListener("keydown",t=>{b!=="map"||ee.open||t.altKey||t.ctrlKey||t.metaKey||(["ArrowLeft","ArrowRight"].includes(t.key)?(t.preventDefault(),Qe("year:"+((y-1+(t.key==="ArrowRight"?1:4))%5+1))):t.key==="Enter"&&t.target===document.body&&(Ue()?Qe("tour"):ve(Ht(y))))}),document.addEventListener("click",t=>{let e=t.target.closest("button[data-chip]");if(e){let r=Number(e.dataset.chip);D[r]!==void 0&&pi(D[r]);return}let i=t.target.closest("button[data-act]");i&&Qe(i.dataset.act)}),K(),$t(v("canvas")).catch(()=>{v("canvas").hidden=!0}),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>C(n("offlineFail")))}bi().catch(t=>{v("main").textContent=String(t)});})();
