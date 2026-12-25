"use strict";(()=>{var ce=[0,3,5];function at(t){let e=t?.current;return{current:typeof e=="number"&&Number.isInteger(e)&&e>=0&&e<8?e:0,levels:Array.from({length:8},(i,n)=>{let o=t?.levels?.[n];return typeof o=="number"&&Number.isInteger(o)&&o>=0&&o<=3?o:0})}}function st(t){let e=t.current;for(let i=1;i<=8;i++){let n=(e+i)%8;if(t.levels[n]<3)return n}return-1}function fi(t){return t==="Unbound name: _"?"gapError":t.startsWith("Unbound name:")?"definition":t.includes("argument")?"arityError":t==="Division by zero"?"zeroError":t==="Expected a procedure"?"callError":t==="Expected a number"?"typeError":t==="Missing expression"?"emptyError":t.includes("Unexpected token")||t==="Expected )"?"parenError":t==="Step limit"||t.includes("stack")?"limit":"syntax"}async function Lt(t,e,i,n){if(e<2){let c=e===0,s=await n(c?t.demo:t.practice.replace("_",i)),l=!s.error&&s.value===(c?i:t.goal);return{ok:l,actual:s.error??s.value,message:c?"why":l?"correct":"explain"}}if(!i.trim())return{ok:!1,actual:"",message:"emptyError"};let o="";for(let[c,[s,l,f]]of t.cases.entries()){let u=t.call?"("+s+" "+l+")":s+" = "+l,h=[t.setup,t.call?"":"(define "+s+" "+l+")",i,t.call?u:t.suffix].filter(Boolean).join(`
`),p=await n(h);if(o=p.value,p.error||o!==String(f))return{ok:!1,actual:p.error??o,message:p.error?fi(p.error):c?"constantError":"needValue",input:u,expected:String(f)}}return{ok:!0,actual:o,message:"crystal"}}function hi(t,e){let i=t.find(o=>o.id===e).reading,n=[];for(let o of i.matchAll(/^( {5}| {10})\(define ([^\s()]+|\([^\s()]+)/gm)){let c=o[2].replace("(","");if(c.includes("<")||["the-global-environment","append"].includes(c))continue;if(c==="input-prompt")break;let s=o.index+o[1].length,l=0,f=!1,u=!1;for(let h=s;h<i.length;h++){let p=i[h];if(p===`
`&&(u=!1),!u&&(p==='"'&&(f=!f),!f&&(p===";"&&(u=!0),p==="("&&l++,p===")"&&--l===0))){n.push(i.slice(s,h+1).replace(new RegExp("^"+o[1],"gm"),""));break}}}return n.join(`

`)}function Bt(t){let e=(...n)=>n.map(o=>"; SICP "+o+`
`+hi(t,o)).join(`

`),i=["+","-","*","/","=","<",">","display","pair?","eq?"].map(n=>"(list '"+n+" "+n+")").join(`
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
(statements (compile '(lambda (x) (+ x 1)) 'val 'next))`}}function At(t,e,i,n){let o=(i?t.exercises:t.chapters)[e];return n(o).replace(/\[\[(images\/\d+\.jpg)\]\]/g,(c,s)=>'<img src="data:image/jpeg;base64,'+t.figures[s]+'" loading="lazy" alt="'+s+'">')}function xi(t,e){return e[t]}function de(t,e){return Et(t,(o,c)=>xi(e,[o,c])).replace("<svg ",'<svg font-family="system-ui, -apple-system, PingFang SC, sans-serif" ')}function Et(t,e){switch(t){case"prefix-cauldron":return`<svg viewBox="0 0 560 190" class="concept-svg" role="img" aria-label="${e("\u524D\u7F00\u8868\u8FBE\u5F0F\u9B54\u6CD5\u9505","Prefix spell cauldron")}">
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
      </svg>`;default:return Et("spell-machine",e)}}function Rt(t){return t.match(/;[^\n]*|"(?:\\.|[^"\\])*"|,@|[()`',]|[^\s()`',;"]+|"/g)??[]}function Nt(t,e){let i=Rt(t),n=Rt(e);return i.length===n.length&&i.every((o,c)=>o===n[c])}function Ie(t,e){let i=0,n=0,o=0,c=0,s=[],l=1,f=!1,u=!1,h=!1;for(let y=0;y<t.length;y++){let b=t[y];if(b===`
`){l++,h=!1,u=!1;continue}if(!h){if(f){u?u=!1:b==="\\"?u=!0:b==='"'&&(f=!1);continue}if(b===";"){h=!0;continue}if(b==='"'){f=!0;continue}b==="("?(i++,s.push(l)):b===")"&&(n++,s.length>0?s.pop():(o++,c||(c=l)))}}let p=s.length,z=p===0&&o===0&&!f,w="";if(f)w=e?'A text quote " was opened but never closed!':'\u6709\u4E00\u4E2A\u53CC\u5F15\u53F7 " \u6253\u5F00\u4E86\u8FD8\u6CA1\u5408\u4E0A\u54E6\uFF01';else if(o>0)w=e?`Extra closing ) near line ${c} (${o} too many).`:`\u7B2C ${c} \u884C\u9644\u8FD1\u591A\u4E86 ${o} \u4E2A\u53F3\u62EC\u53F7 ) \u54E6\u3002`;else if(p>0){let y=s[s.length-1];w=e?`Missing ${p} closing ) \u2014 check the ( on line ${y}.`:`\u8FD8\u5DEE ${p} \u4E2A\u53F3\u62EC\u53F7 ) \u2014\u2014 \u770B\u770B\u7B2C ${y} \u884C\u7684 (\u3002`}else i===0?w=e?"Tip: Wrap Scheme spells in parentheses like (+ 2 3).":"\u5C0F\u63D0\u9192\uFF1AScheme \u5492\u8BED\u7528\u4E00\u5BF9\u62EC\u53F7\u5305\u8D77\u6765\uFF0C\u6BD4\u5982 (+ 2 3)\u3002":w=e?`All parentheses match! (${i} ${i===1?"pair":"pairs"})`:`\u62EC\u53F7\u5168\u90E8\u914D\u5BF9\u5566\uFF01\uFF08\u5171 ${i} \u5BF9\uFF09`;return{ok:z,openCount:i,closeCount:n,missingClose:p,extraClose:o,problemLine:o>0?c:p>0?s[s.length-1]:0,message:w}}function jt(t,e){let{error:i,actual:n="",expected:o="",input:c="",source:s=""}=t,l=(f,u)=>e?u:f;if(i){if(i==="Unbound name: _")return{title:l("\u8FD8\u6709\u5C0F\u7A7A\u7F3A _ \u6CA1\u586B\u5B8C\u54E6\uFF01","There is still a blank _ to fill!"),body:l("\u4EE3\u7801\u91CC\u7684 _ \u662F\u7559\u7ED9\u4F60\u586B\u7A7A\u7684\u5360\u4F4D\u7B26\u3002","The _ in the code is a blank spot waiting for your answer."),suggestion:l("\u628A\u6BCF\u4E2A _ \u66FF\u6362\u6210\u6570\u5B57\u3001\u540D\u5B57\u6216\u4E00\u6BB5\u5C0F\u7B97\u5F0F\u518D\u8FD0\u884C\u3002","Replace each _ with a number, variable name, or mini spell, then try again.")};if(i.startsWith("Unbound name:")){let f=i.slice(13).trim();return{title:l(`\u5B66\u9662\u8FD8\u4E0D\u8BA4\u8BC6\u201C${f}\u201D\u8FD9\u4E2A\u540D\u5B57`,`The academy doesn't know "${f}" yet`),body:l(`\u4F60\u7528\u5230\u4E86 ${f}\uFF0C\u4F46\u8FD8\u6CA1\u6709\u5148\u5B9A\u4E49\u5B83\uFF0C\u6216\u8005\u62FC\u5199\u5DEE\u4E86\u4E00\u70B9\u70B9\u3002`,`Your spell uses "${f}", which hasn't been defined yet (or has a small typo).`),suggestion:l(`\u68C0\u67E5 ${f} \u6709\u6CA1\u6709\u62FC\u9519\u5927\u5C0F\u5199\uFF1B\u5982\u679C\u662F\u65B0\u540D\u5B57\uFF0C\u8BB0\u5F97\u5148\u7528 (define ${f} ...) \u6559\u7ED9\u5B66\u9662\uFF01`,`Check the spelling of "${f}", or teach it first with (define ${f} ...).`)}}if(i==="Expected )"||i.includes("Unexpected token")){let f=Ie(s,e);return{title:l("\u62EC\u53F7\u6CA1\u6709\u914D\u6210\u5BF9\u54E6\uFF01","Parentheses don't match up yet!"),body:f.message,suggestion:l("\u50CF\u5265\u6D0B\u8471\u4E00\u6837\uFF0C\u4ECE\u6700\u91CC\u9762\u90A3\u4E00\u5BF9 ( ) \u5F00\u59CB\u6570\uFF0C\u6BCF\u4E2A ( \u90FD\u8981\u627E\u4E00\u4E2A\u597D\u670B\u53CB )\u3002","Count from the innermost ( ) outward \u2014 every ( needs one matching ) buddy!")}}return i==="Expected a procedure"?{title:l("\u62EC\u53F7\u6700\u524D\u9762\u8981\u653E\u201C\u52A8\u4F5C/\u9B54\u6CD5\u540D\u201D\uFF01","Put the action FIRST right after ( !"),body:l("Scheme \u770B\u5230\u62EC\u53F7\u91CC\u7684\u7B2C\u4E00\u9879\u662F\u6570\u5B57\u800C\u4E0D\u662F\u9B54\u6CD5\uFF08\u6BD4\u5982\u5199\u6210\u4E86 (2 + 3) \u6216 ((5))\uFF09\u3002","Scheme found a number instead of an action right after ( \u2014 like (2 + 3) or ((5))."),suggestion:l("\u628A +\u3001* \u6216\u8FC7\u7A0B\u540D\u79FB\u5230\u62EC\u53F7\u6700\u524D\u9762\uFF0C\u4F8B\u5982 (+ 2 3) \u6216 (* x x)\u3002","Move +, *, or your spell name right after (, like (+ 2 3) or (* x x).")}:i.includes("argument")?{title:l("\u5582\u7ED9\u9B54\u6CD5\u673A\u5668\u7684\u6750\u6599\u6570\u91CF\u4E0D\u5BF9\uFF01","Wrong number of inputs for a spell!"),body:i==="Missing argument"?l("\u8FD9\u53F0\u9B54\u6CD5\u673A\u5668\u8FD8\u5C11\u4E86\u4E00\u4EFD\u8F93\u5165\u6750\u6599\u3002","A procedure was called with too few inputs."):l("\u8FD9\u53F0\u9B54\u6CD5\u673A\u5668\u6536\u5230\u4E86\u591A\u4F59\u7684\u8F93\u5165\u6750\u6599\u3002","A procedure was called with too many inputs."),suggestion:l("\u6570\u4E00\u6570 (define (\u540D\u5B57 \u53C2\u6570...)) \u91CC\u5199\u4E86\u51E0\u4E2A\u53C2\u6570\uFF0C\u8C03\u7528\u65F6\u5C31\u653E\u51E0\u4E2A\u6570\u3002","Count how many inputs the spell expects in its (define (...)) and pass that exact count.")}:i==="Division by zero"?{title:l("\u4E0D\u80FD\u9664\u4EE5 0 \u54E6\uFF01","Oops \u2014 division by zero!"),body:l("\u628A\u4E1C\u897F\u5206\u6210 0 \u4EFD\u662F\u6CA1\u6709\u610F\u4E49\u7684\uFF0C\u6240\u4EE5\u9664\u6CD5\u505C\u4E86\u4E0B\u6765\u3002","Splitting a number into 0 parts isn't allowed."),suggestion:l("\u7528 (if (= n 0) ... (/ ... n)) \u5148\u628A 0 \u62E6\u4F4F\uFF0C\u8FD9\u6837\u5C31\u4E0D\u4F1A\u771F\u7684\u9664\u4EE5 0 \u4E86\u3002","Guard it with (if (= n 0) ... (/ ... n)) so division only runs when n is not 0.")}:i==="Expected a number"?{title:l("\u7B97\u672F\u9B54\u6CD5\u53EA\u80FD\u5403\u6570\u5B57\u54E6\uFF01","Math spells only accept numbers!"),body:l("\u4F60\u628A\u4E00\u4E2A\u5217\u8868\u3001\u7B26\u53F7\u6216\u51FD\u6570\u672C\u8EAB\u4F20\u7ED9\u4E86 +\u3001-\u3001*\u3001/\u3002","Something other than a number (like a list or procedure) was passed to +, -, *, or /."),suggestion:l("\u68C0\u67E5\u662F\u4E0D\u662F\u5FD8\u4E86\u7528 (car ...) \u53D6\u51FA\u6570\u5B57\uFF0C\u6216\u5FD8\u4E86\u7ED9\u51FD\u6570\u52A0\u62EC\u53F7\u53BB\u8C03\u7528\u5B83\u3002","Check if you need (car ...) to grab a number, or parentheses to actually call a procedure.")}:i==="Expected a pair"?{title:l("car / cdr \u53EA\u80FD\u6253\u5F00\u6709\u4E1C\u897F\u7684\u76D2\u5B50\uFF01","car / cdr needs a non-empty box!"),body:l("\u4F60\u8BD5\u7740\u4ECE\u4E00\u4E2A\u7A7A\u5217\u8868 '() \u6216\u666E\u901A\u6570\u5B57\u91CC\u7528 car / cdr \u53D6\u4E1C\u897F\u3002","You tried to use car or cdr on an empty list '() or a plain number."),suggestion:l("\u5148\u7528 (if (null? xs) ...) \u68C0\u67E5\u5217\u8868\u662F\u4E0D\u662F\u7A7A\u4E86\uFF0C\u518D\u8C03\u7528 car \u548C cdr\u3002","Check (if (null? xs) ...) first before calling car or cdr.")}:i==="Step limit"||i.includes("stack")||i.includes("Timed out")||i.includes("\u8D85\u65F6")?{title:l("\u9B54\u6CD5\u8FDB\u5165\u4E86\u65E0\u9650\u5FAA\u73AF\uFF01","Your spell ran in an endless loop!"),body:l("\u5492\u8BED\u4E00\u76F4\u5728\u91CD\u590D\u8C03\u7528\u81EA\u5DF1\uFF0C\u6CA1\u6709\u8D70\u5230\u505C\u4E0B\u6765\u7684\u51FA\u53E3\u3002","The spell kept repeating forever without hitting a stopping case."),suggestion:l("\u68C0\u67E5 (if ...) \u6216 (cond ...) \u7684\u505C\u6B62\u6761\u4EF6\uFF0C\u5E76\u786E\u8BA4\u6BCF\u6B21\u9012\u5F52\u65F6\u6570\u5B57\u90FD\u5728\u53D8\u5C0F\u3001\u5217\u8868\u90FD\u5728\u53D8\u77ED\u3002","Check your stopping condition in (if ...) or (cond ...) and make sure the input shrinks each step.")}:i==="Missing expression"?{title:l("\u7F16\u8F91\u5668\u91CC\u8FD8\u6CA1\u6709\u5B8C\u6574\u7684\u5492\u8BED\u54E6","There is no spell to run yet"),body:l("\u8BF7\u5199\u4E00\u6BB5 Scheme \u8868\u8FBE\u5F0F\u518D\u70B9\u8FD0\u884C\u3002","Write a Scheme expression first, then press Run."),suggestion:l("\u53EF\u4EE5\u70B9\u4E0B\u9762\u7684\u201C\u4EE3\u7801\u79EF\u6728\u201D\u6309\u94AE\u5E2E\u81EA\u5DF1\u5F00\u5934\uFF01","Try tapping one of the Code Chips below to get started!")}:{title:l("\u65BD\u6CD5\u9047\u5230\u4E00\u70B9\u5C0F\u72B6\u51B5","The spell ran into a small snag"),body:i,suggestion:l("\u70B9\u4E0B\u9762\u7684\u201C\u5206\u7EA7\u63D0\u793A\u201D\u4E00\u6B65\u6B65\u770B\u770B\u601D\u8DEF\u5427\uFF01","Open the next Hint below to walk through it step by step!")}}return n==="#procedure"?{title:l("\u4F60\u4EA4\u51FA\u7684\u662F\u201C\u673A\u5668\u672C\u8EAB\u201D\uFF0C\u8FD8\u6CA1\u542F\u52A8\u5B83\uFF01","You returned the machine itself instead of running it!"),body:l("\u7ED3\u679C\u662F #procedure\uFF0C\u8BF4\u660E\u8FD9\u91CC\u8FD4\u56DE\u7684\u662F\u4E00\u4E2A\u51FD\u6570\uFF0C\u4F46\u9898\u76EE\u60F3\u8981\u7B97\u51FA\u5177\u4F53\u7684\u503C\u3002","The result was #procedure, meaning a procedure came back instead of its output value."),suggestion:l("\u68C0\u67E5\u6709\u6CA1\u6709\u5C11\u5199\u4E00\u5BF9\u62EC\u53F7\u53BB\u8C03\u7528\u5B83\uFF0C\u4F8B\u5982\u628A f \u6539\u6210 (f x)\u3002","Check if you need parentheses to call it, like (f x) instead of f.")}:n==="ok"?{title:l("\u5492\u8BED\u5B58\u597D\u4E86\uFF0C\u4F46\u8FD8\u6CA1\u6709\u8FD4\u56DE\u7ED3\u679C\u54E6","The spell was saved, but nothing was returned"),body:l("(define ...) \u4F1A\u8FD4\u56DE ok\u3002\u5982\u679C\u9898\u76EE\u8981\u4F60\u7B97\u4E00\u4E2A\u7ED3\u679C\uFF0C\u6700\u540E\u4E00\u884C\u8981\u5199\u51FA\u8868\u8FBE\u5F0F\u3002","(define ...) returns ok. If the puzzle asks for a value, put that expression on the last line."),suggestion:l("\u70B9\u5F00\u7B2C 3 \u7EA7\u63D0\u793A\u770B\u770B\u586B\u7A7A\u9AA8\u67B6\u957F\u4EC0\u4E48\u6837\uFF01","Check Hint 3 to see the exact shape of the answer!")}:{title:l("\u79BB\u76EE\u6807\u5F88\u8FD1\u5566\uFF0C\u7ED3\u679C\u5DEE\u4E86\u4E00\u70B9\u70B9\uFF01","Close! The output doesn't match the goal yet."),body:c?l(`\u6D4B\u8BD5 ${c} \u65F6\uFF0C\u4F60\u7684\u5492\u8BED\u7B97\u51FA ${n}\uFF0C\u4F46\u76EE\u6807\u60F3\u8981 ${o}\u3002`,`For ${c}, your spell gave ${n}, but the goal is ${o}.`):l(`\u4F60\u7684\u5492\u8BED\u7B97\u51FA ${n||"(\u7A7A)"}\uFF0C\u4F46\u76EE\u6807\u60F3\u8981 ${o||"\u53E6\u4E00\u4E2A\u503C"}\u3002`,`Your spell gave ${n||"(nothing)"}, while the goal is ${o||"a different value"}.`),suggestion:l("\u70B9\u201C\u67E5\u770B\u4E0B\u4E00\u7EA7\u63D0\u793A\u201D\u514D\u8D39\u770B\u62C6\u6B65\u8BB2\u89E3\u6216\u4E00\u952E\u586B\u5165\u9AA8\u67B6\uFF0C\u5B8C\u5168\u4E0D\u6263\u5206\u54E6\uFF01","Tap the next Hint below (100% free!) for a step-by-step walkthrough or a fill-in skeleton.")}}var H=[["1.1","1.3","1.5","1.17","1.42"],["2.7","2.17","2.21","2.25","2.67"],["3.1","3.2","3.12","3.38","3.53"],["4.27","4.38","4.42","4.65"],["5.2","5.8","5.20","5.41"]],ui={"1.1":1,"1.3":1,"1.5":1,"1.17":2,"1.42":3,"2.7":1,"2.17":2,"2.21":2,"2.25":2,"2.67":3,"3.1":1,"3.2":1,"3.12":3,"3.38":4,"3.53":5,"4.27":2,"4.38":3,"4.42":3,"4.65":4,"5.2":1,"5.8":2,"5.20":3,"5.41":5},pi=["1.10","1.15","1.16","1.18","1.20","1.37","1.40","1.43","2.4","2.27","2.28","2.34","2.36","2.37","2.75","2.77","3.9","3.17","3.18","3.20","3.39","3.54","3.58","3.71","4.6","4.25","4.29","4.40","4.43","5.14","5.26","5.27","5.35"],Fe=H.flat();function Ue(t){return Fe.includes(t)?"main":pi.includes(t)?"advanced":["2.42","2.52","2.97","3.48","3.80","4.44","4.78","4.79","5.19","5.50","5.51","5.52"].includes(t)?"project":"side"}var lt=`(define (p)
  (p))
(define (test x y)
  (if (= x 0)
      0
      y))
(test 0 (p))`,N={"1.1":["(list ...)","","(10 12 8 3 6 19 #f 4 16 6 16)"],"1.2":["(/ ... ...)","",String(-74/300)],"1.3":[`(define (largest a b c)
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
(map (lambda (k) (find-variable k e)) '(c x w))`,"((1 2) (2 0) not-found)"]};function _t(t,e){return t==="1.2"?Math.abs(Number(e)+74/300)<1e-10:N[t]?.[2]===e}function Pt(){return{version:2,tips:!0,tutorial:at(),lang:1,reader:1,free:!1,parentMode:!1,music:!0,sfx:!0,read:[],warmups:[],done:[],mastered:[],cleared:[],wins:[],drafts:{},inventory:{},topic:"1",depth:0}}function ct(t,e){if(!t||typeof t!="object")throw Error("Invalid save");let i=t;if(![1,2].includes(i.version))throw Error("Unsupported save");let n=e.map(h=>h.id),o=e.flatMap(h=>Object.keys(h.exercises));function c(h,p){if(!Array.isArray(h))throw Error("Invalid list");return[...new Set(h.filter(z=>p.includes(z)))]}function s(h){if(h===void 0)return[];if(!Array.isArray(h))throw Error("Invalid list");return[...new Set(h.filter(p=>typeof p=="string"&&/^[\w.:-]{1,40}$/.test(p)))]}function l(h){if(!h||typeof h!="object"||Array.isArray(h))throw Error("Invalid projects");return Object.fromEntries(Object.entries(h).filter(([p,z])=>/^[\p{L}\p{N} _.-]{1,80}$/u.test(p)&&typeof z=="string"&&z.length<=2e5))}let f=[1,2,3,4,5],u=c(i.done??i.completed,o);return{version:2,tips:i.tips!==!1,tutorial:at(i.tutorial),done:u,lang:i.lang===0?0:1,reader:i.reader===2||i.reader===0?i.reader:1,topic:n.includes(i.topic)?i.topic:"1",free:i.free===!0,parentMode:i.parentMode===!0,depth:[0,1,2].includes(i.depth)?i.depth:0,read:c(i.read??[],n),warmups:s(i.warmups),mastered:c(i.mastered??[],u.filter(h=>N[h])),cleared:c(i.cleared??[],f),wins:c(i.wins??[],f),drafts:l(i.drafts??{}),inventory:l(i.inventory??{}),music:i.music!==!1,sfx:i.sfx!==!1}}function ee(t,e){return t.free||e===1||H.slice(0,e-1).every((i,n)=>t.cleared.includes(n+1)||i.every(o=>t.mastered.includes(o)))}function dt(t,e){let i=Number(e[0]),n=Number(e.split(".")[1]||1);return t.free||t.cleared.includes(i)||ee(t,i)&&H[i-1].filter(o=>(ui[o]??1)<n).every(o=>t.mastered.includes(o))}function $e(t){return{hp:24,foe:18+t*4,round:1}}function Ht(t,e,i){let n=Number(i);if(!Number.isInteger(n)||!i||Math.abs(n)>12||!n)throw Error("Invalid spell");let o=t.round%3===0?12:3+e,c=Math.min(o,Math.max(0,-n)),s=Math.max(0,n)+Math.floor(c/2),l=Math.max(0,t.foe-s);return{hp:l===0?t.hp:Math.max(0,t.hp+c-o),foe:l,round:t.round+1}}function qt(t,e){let i=Object.keys(e).filter(s=>s[0]===t[0]),n=i.indexOf(t),o=[t,i[(n+1)%i.length],i[(n+3)%i.length]],c=(Number(t[0])+n*7)%3;return o.slice(c).concat(o.slice(0,c))}var Ot={1:["(+ _ _)","(* _ _)","(if (= _ _) _ _)",`(define (_ x)
  _)`],2:["(car _)","(cdr _)","(cons _ _)","(list _ _)","(map _ _)","(null? _)"],3:[`(lambda (x)
  _)`,"(set! _ _)",`(begin
  _
  _)`,"(cons-stream _ _)"],4:["(list _ _)","(quote _)",`(let ((x _))
  _)`,`(cond (_ _)
      (else _))`],5:[`(let loop ((n _))
  _)`,`(if (> _ _)
    _
    _)`,"(list _ _)"]};function fe(t,e,i=""){let n=[];if(i){let s=t.hints[i];s?.guideId&&n.push(s.guideId),n.push("ex:"+i)}let o=e.split(".");for(let s=o.length;s>=1;s--)n.push(o.slice(0,s).join("."));for(let s of n)if(t.guides[s])return t.guides[s];let c=e[0]||"1";return t.guides[c]??Object.values(t.guides)[0]}function mi(t){let e=N[t];if(!e)return`; Step 1: Write your idea or mini Scheme experiment here
`;let i=e[0];return i.includes("_")?i:i.includes("...")?i.replace(/\.\.\./g,"_"):i.trim()==="0"?"_":i.replace(/\n  (?:0|1|xs|f|x|#f|'not-found|form|product)\)/g,`
  _)`)}function De(t,e,i,n,o,c){let s=t.hints[e];if(s)return s;let l=Number(e[0])||1,f=o[e],u=n[i]??n[String(l)],h=N[e],p=c["tip"+e],z=`\u8FD9\u9053\u9898\u7684\u6311\u6218\u662F\uFF1A${f[0]}\u3002\u8BB0\u4F4F\u672C\u8282\u53E3\u8BC0\uFF1A${u[1]}`,w=`Here is your quest: ${f[1]}. Remember this chapter's rule: ${u[2]}`,y=p?`\u62C6\u6B65\u601D\u8DEF\uFF1A${p[0]}${h?.[1]?` \u5148\u62FF\u6D4B\u8BD5\u91CC\u7684\u7B2C\u4E00\u4E2A\u4F8B\u5B50\u624B\u7B97\u4E00\u904D\uFF1A${h[1].split(`
`)[0]}`:""}`:h?.[1]?"\u4E00\u6B65\u6B65\u6765\uFF1A1) \u5148\u770B\u4E0B\u65B9\u6D4B\u8BD5\u8868\u8FBE\u5F0F\u600E\u4E48\u8C03\u7528\u4F60\u7684\u5492\u8BED\uFF1B2) \u62FF\u6700\u7B80\u5355\u7684\u8F93\u5165\u5728\u5FC3\u91CC\u7B97\u4E00\u904D\u76EE\u6807\u503C\uFF1B3) \u4FDD\u7559\u51FD\u6570\u540D\u548C\u53C2\u6570\uFF0C\u53EA\u628A\u51FD\u6570\u4F53\u586B\u51FA\u6765\u3002":"\u4E00\u6B65\u6B65\u6765\uFF1A1) \u5148\u7528\u7F16\u8F91\u5668\u8FD0\u884C\u672C\u8282\u793A\u4F8B\u770B\u770B\u4F1A\u53D1\u751F\u4EC0\u4E48\uFF1B2) \u5BF9\u7167\u9898\u76EE\u91CC\u7684\u7EBF\u7D22\u4E00\u6B65\u6B65\u63A8\u7B97\u7ED3\u679C\uFF1B3) \u628A\u4F60\u7684\u601D\u8DEF\u6216 Scheme \u8868\u8FBE\u5F0F\u5199\u4E0B\u6765\u3002",b=p?`Step-by-step clue: ${p[1]}${h?.[1]?` Try tracing the first test by hand: ${h[1].split(`
`)[0]}`:""}`:h?.[1]?"Take it step by step: 1) Check how the test calls your spell; 2) Work out the easiest test input by hand; 3) Keep the spell name and parameters, and fill in the body.":"Take it step by step: 1) Run the section example to see how it behaves; 2) Follow the clues one step at a time; 3) Write your answer or Scheme test in the editor.",T=mi(e),k=h?["\u70B9\u201C\u586B\u5165\u9AA8\u67B6\u201D\u653E\u8FDB\u7F16\u8F91\u5668\uFF0C\u518D\u628A _ \u6362\u6210\u4F60\u7B97\u597D\u7684\u8868\u8FBE\u5F0F\uFF01",'Tap "Fill skeleton" to put this starter in the editor, then replace each _ with your spell!']:["\u5148\u5728\u7F16\u8F91\u5668\u91CC\u5199\u4E0B\u4F60\u7684\u63A8\u7406\u6B65\u9AA4\uFF0C\u4E5F\u53EF\u4EE5\u5199\u51E0\u884C Scheme \u9A8C\u8BC1\u81EA\u5DF1\u7684\u60F3\u6CD5\u3002","Write your reasoning in the editor \u2014 you can also run small Scheme tests to check your idea."],C=[`\u5B8C\u6574\u601D\u8DEF\uFF1A${f[2]}`,`How it works: ${f[3]}`];return{story:[z,w],steps:[y,b],skeleton:T,skeletonNote:k,walkthrough:C,chips:Ot[l]??Ot[1],guideId:fe(t,i,e).id}}var ie=[[21,74],[50,84],[80,73],[78,47],[50,38]];function Ft(t){t.width=960,t.height=710;let e=t.getContext("2d");if(!e)return Promise.resolve();let i=e,n=270,o=510,c=performance.now(),s=0;function l(p,z,w,y){i.save(),i.translate(p,z),i.fillStyle=`rgba(255, 232, 138, ${y.toFixed(3)})`,i.beginPath();for(let b=0;b<8;b++){let T=b*Math.PI/4,k=b%2===0?w:w*.42,C=Math.cos(T)*k,A=Math.sin(T)*k;b===0?i.moveTo(C,A):i.lineTo(C,A)}i.closePath(),i.fill(),i.restore()}function f(p,z,w){i.save(),i.translate(p,z+w),i.fillStyle="rgba(38, 86, 114, 0.25)",i.beginPath(),i.ellipse(0,6-w*.4,18,6,0,0,Math.PI*2),i.fill(),i.fillStyle="#e05a5a",i.strokeStyle="#ffd97d",i.lineWidth=2.5,i.beginPath(),i.moveTo(-15,0),i.lineTo(0,-32),i.lineTo(15,0),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#ffe0bd",i.beginPath(),i.arc(0,-25,9,0,Math.PI*2),i.fill(),i.fillStyle="#2b3a55",i.beginPath(),i.arc(-3,-25,1.3,0,Math.PI*2),i.arc(3,-25,1.3,0,Math.PI*2),i.fill(),i.fillStyle="#2a6f97",i.strokeStyle="#ffd97d",i.lineWidth=2,i.beginPath(),i.moveTo(-16,-29),i.lineTo(2,-50),i.lineTo(9,-48),i.lineTo(7,-42),i.lineTo(16,-29),i.closePath(),i.fill(),i.stroke(),i.strokeStyle="#9c6644",i.lineWidth=2.5,i.beginPath(),i.moveTo(10,-8),i.lineTo(22,-31),i.stroke(),l(22,-31,8+Math.sin(s*4)*1.4,.96),i.restore()}function u(p,z,w){i.save(),i.translate(p,z);let y=1+.14*Math.sin(s*5+w),b=i.createRadialGradient(0,-14,3,0,-14,42*y);b.addColorStop(0,"rgba(255, 245, 160, 0.9)"),b.addColorStop(.45,"rgba(255, 180, 50, 0.45)"),b.addColorStop(1,"rgba(255, 160, 30, 0)"),i.fillStyle=b,i.beginPath(),i.arc(0,-14,42*y,0,Math.PI*2),i.fill(),i.fillStyle="#92400e",i.strokeStyle="#fde68a",i.lineWidth=1.6,i.beginPath(),i.moveTo(-10,-2),i.lineTo(10,-2),i.lineTo(7,8),i.lineTo(-7,8),i.closePath(),i.fill(),i.stroke();let T=Math.sin(s*7+w)*2.5;i.fillStyle="#f97316",i.beginPath(),i.moveTo(-9,-2),i.quadraticCurveTo(-11,-18,T,-31*y),i.quadraticCurveTo(11,-18,9,-2),i.closePath(),i.fill(),i.fillStyle="#fef08a",i.beginPath(),i.moveTo(-5,-2),i.quadraticCurveTo(-6,-12,T*.6,-21*y),i.quadraticCurveTo(6,-12,5,-2),i.closePath(),i.fill();for(let k=0;k<4;k++){let C=(s*.9+w+k*.25)%1,A=Math.sin(C*6+k*2)*8,Oe=-18-C*34;i.fillStyle=`rgba(255, 240, 140, ${(1-C).toFixed(2)})`,i.beginPath(),i.arc(A,Oe,2.2*(1-C*.5),0,Math.PI*2),i.fill()}i.restore()}function h(p){requestAnimationFrame(h);let z=Math.min(.05,(p-c)/1e3);if(c=p,t.hidden||!t.offsetWidth)return;s+=z;let w=Math.max(0,Math.min(ie.length-1,Number(t.dataset.year||1)-1)),[y,b]=ie[w];n+=(y*9.6+50-n)*.09,o+=(b*7.1-24-o)*.09,i.clearRect(0,0,960,710);let T=(t.dataset.torches||"").split(",").map(Number).filter(k=>k>=1&&k<=ie.length);for(let k of T){let[C,A]=ie[k-1];u(C*9.6,A*7.1-108,k*1.4)}for(let k=0;k<42;k++){let C=(k*173+12*Math.sin(k+s*1.2))%960,A=700-(s*14+k*83)%700,Oe=1.6+k%3*.9,Ct=.35+.35*Math.sin(k*1.7+s*2.2);k%5===0?l(C,A,Oe*2.2,Ct):(i.fillStyle=`rgba(255, 245, 196, ${Ct.toFixed(3)})`,i.beginPath(),i.arc(C,A,Oe,0,Math.PI*2),i.fill())}f(n,o,3*Math.sin(s*2.4))}return requestAnimationFrame(h),Promise.resolve()}var Ye=[{year:1,name:"Candlekeep Morning (C Major)",label:["\u7B2C1\u7AE0 \xB7 \u70DB\u5149\u6668\u66F2\uFF08\u6B22\u5FEB\u6728\u7434\uFF09","Ch.1 \xB7 Candlekeep Morning (Sunny Marimba)"],bpm:84,lead:"marimba",accompaniment:"kalimba",woodblockSteps:[2,6],chords:[[60,64,67,72],[59,62,67,71],[57,60,64,67],[53,57,60,64],[60,64,67,72],[50,57,60,65],[55,59,62,67],[60,64,67,72]],bass:[48,47,45,41,48,50,43,48],arpOrder:[0,-1,1,2,3,-1,2,-1],melody:[72,0,76,79,0,76,74,0,79,0,74,0,71,0,0,0,72,0,76,72,69,0,72,0,74,0,72,69,65,0,0,0,76,0,79,84,0,81,79,0,77,0,74,0,72,0,74,0,79,0,76,74,71,0,74,0,72,0,0,76,72,0,0,0],counter:[0,0,0,0,84,0,0,0,0,0,0,0,0,0,79,0,0,0,0,0,0,0,76,0,0,0,0,0,0,77,0,0,0,0,0,0,88,0,0,0,0,0,0,0,0,81,0,0,0,0,0,0,0,0,79,0,0,0,0,0,84,0,0,0]},{year:2,name:"Starlight Archive (F Major)",label:["\u7B2C2\u7AE0 \xB7 \u661F\u56FE\u516B\u97F3\u76D2\uFF08\u6C34\u6676\u7AD6\u7434\uFF09","Ch.2 \xB7 Starlight Archive (Music Box & Harp)"],bpm:80,lead:"celesta",accompaniment:"harp",woodblockSteps:[],chords:[[53,57,60,65],[52,55,60,64],[50,53,57,60],[58,62,65,69],[53,57,60,65],[55,58,62,65],[60,64,67,70],[53,57,60,65]],bass:[41,40,38,46,41,43,48,41],arpOrder:[0,1,2,3,2,1,3,-1],melody:[77,0,81,0,84,0,81,79,76,0,79,0,72,0,0,0,74,0,77,81,0,79,77,0,74,0,77,0,81,0,0,0,84,0,81,77,0,79,81,0,79,0,74,0,77,0,0,0,79,0,81,79,76,0,72,0,77,0,0,0,81,0,0,0],counter:[0,0,0,89,0,0,0,0,0,0,0,0,0,84,0,0,0,0,0,0,86,0,0,0,0,0,0,0,0,89,0,0,0,0,0,0,89,0,0,0,0,0,0,0,0,86,0,0,0,0,0,0,0,0,84,0,0,0,0,0,89,0,0,0]},{year:3,name:"Echo Woodland (G Major)",label:["\u7B2C3\u7AE0 \xB7 \u8BB0\u5FC6\u6797\u95F4\u7B1B\uFF08\u9676\u7B1B\u62E8\u5F26\uFF09","Ch.3 \xB7 Echo Woodland (Ocarina & Pizzicato)"],bpm:78,lead:"flute",accompaniment:"pizz",woodblockSteps:[4],chords:[[55,59,62,67],[54,57,62,66],[52,55,59,62],[60,64,67,71],[55,59,62,67],[57,60,64,67],[50,57,62,66],[55,59,62,67]],bass:[43,42,40,48,43,45,50,43],arpOrder:[0,-1,2,-1,1,3,-1,2],melody:[79,0,74,0,71,74,79,0,78,0,74,0,69,0,0,0,76,0,79,76,74,0,71,0,72,0,76,0,79,0,0,0,83,0,79,0,76,79,74,0,72,0,76,74,72,0,69,0,74,0,78,0,81,0,78,0,79,0,0,0,0,0,0,0],counter:[0,0,0,0,0,0,0,83,0,0,0,0,0,0,78,0,0,0,0,0,0,0,0,79,0,0,0,0,0,0,84,0,0,0,0,0,0,0,0,86,0,0,0,0,0,0,0,81,0,0,0,0,0,0,0,86,0,0,0,0,83,0,0,0]},{year:4,name:"Twin Spires Detective (D Major)",label:["\u7B2C4\u7AE0 \xB7 \u53CC\u5854\u5C0F\u4FA6\u63A2\uFF08\u4FCF\u76AE\u6728\u7434\uFF09","Ch.4 \xB7 Twin Spires Detective (Playful Xylophone)"],bpm:88,lead:"xylophone",accompaniment:"detective",woodblockSteps:[0,3,6],chords:[[50,54,57,62],[49,57,61,64],[59,62,66,69],[55,59,62,66],[50,54,57,62],[52,55,59,62],[57,61,64,67],[50,54,57,62]],bass:[38,49,47,43,38,40,45,38],arpOrder:[0,-1,1,2,-1,3,1,-1],melody:[74,0,78,0,81,78,74,0,76,0,81,0,73,0,0,0,71,0,74,78,0,76,74,0,79,0,74,0,71,0,0,0,78,0,81,86,0,83,81,0,79,0,76,0,74,0,71,0,73,0,76,81,0,79,76,0,74,0,0,78,74,0,0,0],counter:[0,0,0,81,0,0,0,0,0,0,0,85,0,0,0,0,0,0,0,0,83,0,0,0,0,0,0,0,0,79,0,0,0,0,0,0,90,0,0,0,0,0,0,0,0,83,0,0,0,0,0,0,85,0,0,0,0,0,0,0,86,0,0,0]},{year:5,name:"Sky Citadel Adventure (F Lydian)",label:["\u7B2C5\u7AE0 \xB7 \u5929\u7A79\u4E91\u7AEF\u822A\u884C\uFF08\u5706\u53F7\u949F\u7434\uFF09","Ch.5 \xB7 Sky Citadel Adventure (Horn & Bells)"],bpm:84,lead:"bells",accompaniment:"horn",woodblockSteps:[0,4],chords:[[53,57,60,65],[53,55,59,62],[52,55,59,64],[57,60,64,67],[58,62,65,69],[60,64,67,72],[50,57,60,65],[53,57,60,65]],bass:[41,41,40,45,46,48,50,41],arpOrder:[0,1,2,-1,3,2,1,3],melody:[77,0,81,84,0,83,81,0,79,0,83,0,86,0,0,0,84,0,79,76,0,79,83,0,81,0,76,0,72,0,0,0,74,0,77,81,0,84,81,0,79,0,84,0,88,0,0,0,86,0,84,81,79,0,77,0,81,0,0,84,77,0,0,0],counter:[65,0,0,0,69,0,0,0,67,0,0,0,71,0,0,0,64,0,0,0,67,0,0,0,69,0,0,0,72,0,0,0,70,0,0,0,74,0,0,0,72,0,0,0,76,0,0,0,69,0,0,0,72,0,0,0,65,0,0,0,77,0,0,0]}];function Ze(t){let e=Math.max(0,Math.min(Ye.length-1,Math.round(t)-1));return Ye[e]}function Ut(t){return 440*2**((t-69)/12)}var ue,L,O,ze,ft,ht=0,We=0,Ke=1,Dt=!0;function gi(t){if(ft)return ft;let e=Math.floor(t.sampleRate*.35),i=t.createBuffer(1,e,t.sampleRate),n=i.getChannelData(0);for(let o=0;o<e;o++)n[o]=Math.random()*2-1;return ft=i,i}function Ve(t,e,i,n,o,c,s){let l=t.createBufferSource();l.buffer=gi(t);let f=t.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(o,i),f.Q.setValueAtTime(c,i);let u=t.createGain();u.gain.setValueAtTime(1e-4,i),u.gain.linearRampToValueAtTime(s,i+Math.min(.02,n*.25)),u.gain.exponentialRampToValueAtTime(1e-4,i+n),l.connect(f).connect(u).connect(e),l.start(i),l.stop(i+n+.02)}function I(t,e,i,n,o,c,s,l,f,u=!1){let h=Ut(i),p=t.createBiquadFilter();p.type="lowpass",p.frequency.setValueAtTime(s,n),p.frequency.exponentialRampToValueAtTime(Math.max(260,s*.45),n+o);let z=t.createGain();z.gain.setValueAtTime(1e-4,n),z.gain.linearRampToValueAtTime(l,n+f),z.gain.exponentialRampToValueAtTime(1e-4,n+o),p.connect(z),z.connect(e),u&&ze&&z.connect(ze);for(let w of c){let y=t.createOscillator(),b=t.createGain();y.type=w.wave,y.frequency.setValueAtTime(h*w.ratio,n),w.detune&&y.detune.setValueAtTime(w.detune,n),b.gain.setValueAtTime(w.weight,n),y.connect(b).connect(p),y.start(n),y.stop(n+o+.03)}}function te(t,e,i,n,o,c=!0){I(t,e,i,n,.68,[{ratio:1,weight:.78,wave:"sine"},{ratio:4,weight:.16,wave:"sine"},{ratio:2,weight:.06,wave:"triangle"}],2200,o,.007,c)}function Se(t,e,i,n,o,c=!0){I(t,e,i,n,1.15,[{ratio:1,weight:.7,wave:"sine",detune:-2},{ratio:2,weight:.22,wave:"sine",detune:2},{ratio:3,weight:.08,wave:"triangle"}],3600,o,.01,c)}function yi(t,e,i,n,o,c=!0){Ve(t,e,n,.08,Ut(i)*1.8,3,o*.12),I(t,e,i,n,1.05,[{ratio:1,weight:.76,wave:"sine",detune:-3},{ratio:1,weight:.16,wave:"triangle",detune:3},{ratio:2,weight:.08,wave:"sine"}],1850,o,.06,c)}function wi(t,e,i,n,o,c=!0){I(t,e,i,n,.4,[{ratio:1,weight:.65,wave:"sine"},{ratio:3,weight:.25,wave:"sine"},{ratio:2,weight:.1,wave:"triangle"}],3200,o,.004,c)}function Ge(t,e,i,n,o,c=!0){I(t,e,i,n,1.35,[{ratio:1,weight:.64,wave:"sine",detune:-1.5},{ratio:2,weight:.22,wave:"sine",detune:1.5},{ratio:2.756,weight:.09,wave:"sine"},{ratio:4,weight:.05,wave:"triangle"}],4200,o,.008,c)}function bi(t,e,i,n,o){I(t,e,i,n,1.55,[{ratio:1,weight:.62,wave:"triangle",detune:-2},{ratio:2,weight:.26,wave:"sine",detune:2},{ratio:3,weight:.12,wave:"sine"}],1100,o,.14,!0)}function xe(t,e,i,n,o){I(t,e,i,n,.95,[{ratio:1,weight:.8,wave:"triangle"},{ratio:2,weight:.2,wave:"sine"}],2100,o,.012,!0)}function ki(t,e,i,n,o){I(t,e,i,n,.34,[{ratio:1,weight:.72,wave:"triangle"},{ratio:2,weight:.28,wave:"sine"}],1450,o,.005,!1)}function xt(t,e,i,n,o){let c=n?940:720,s=t.createOscillator(),l=t.createGain();s.type="sine",s.frequency.setValueAtTime(c*1.12,i),s.frequency.exponentialRampToValueAtTime(c,i+.045),l.gain.setValueAtTime(1e-4,i),l.gain.linearRampToValueAtTime(o,i+.003),l.gain.exponentialRampToValueAtTime(1e-4,i+.075),s.connect(l).connect(e),s.start(i),s.stop(i+.085)}function vi(){if(!ue||!L||!Dt||document.hidden||ue.state!=="running")return;let t=ue,e=Ze(Ke),i=We%64,n=Math.floor(i/8),o=i%8,c=e.chords[n],s=t.currentTime+.02;if(o===0){for(let h of c.slice(0,3))I(t,L,h,s,2.8,[{ratio:1,weight:.75,wave:"sine",detune:-3},{ratio:1,weight:.25,wave:"sine",detune:3}],780,.015,.35);I(t,L,e.bass[n],s,e.accompaniment==="detective"?.45:1.3,[{ratio:1,weight:.85,wave:"sine"},{ratio:2,weight:.15,wave:"triangle"}],520,.046,.02)}else o===4&&I(t,L,e.bass[n]+7,s,e.accompaniment==="detective"?.35:.8,[{ratio:1,weight:1,wave:"sine"}],460,.028,.02);let l=e.arpOrder[o];if(l>=0){let h=c[l];e.accompaniment==="kalimba"?te(t,L,h,s,.024,!0):e.accompaniment==="harp"?xe(t,L,h,s,.025):e.accompaniment==="pizz"||e.accompaniment==="detective"?ki(t,L,h,s,.032):xe(t,L,h,s,.026)}e.woodblockSteps.includes(o)&&xt(t,L,s,o%4!==0,.015);let f=e.counter[i];f>0&&(e.accompaniment==="horn"?bi(t,L,f,s,.026):Se(t,L,f,s,.018,!0));let u=e.melody[i];u>0&&(e.lead==="marimba"?te(t,L,u,s,.05):e.lead==="celesta"?Se(t,L,u,s,.04):e.lead==="flute"?yi(t,L,u,s,.038):e.lead==="xylophone"?wi(t,L,u,s,.044):Ge(t,L,u,s,.036)),We=(We+1)%64}function It(){ht&&window.clearInterval(ht);let t=Ze(Ke),e=Math.round(60/t.bpm/2*1e3);ht=window.setInterval(vi,e)}function he(t,e,i){let n=t.currentTime+.01;switch(i){case"tap":xt(t,e,n,!0,.07),te(t,e,72,n,.045,!1);break;case"page":Ve(t,e,n,.11,2100,1.4,.055),xe(t,e,79,n+.02,.04);break;case"chip":xt(t,e,n,!1,.065),te(t,e,76,n+.035,.06,!1);break;case"hint":Se(t,e,79,n,.065,!0),Se(t,e,84,n+.085,.07,!0);break;case"run":Ve(t,e,n,.14,3200,2.2,.03),[72,76,79].forEach((o,c)=>xe(t,e,o,n+c*.035,.055));break;case"correct":[72,76,79,84].forEach((o,c)=>{te(t,e,o,n+c*.055,.06,!1),Se(t,e,o,n+c*.055+.015,.075,!0)});break;case"retry":te(t,e,64,n,.072,!1),te(t,e,60,n+.11,.068,!1);break;case"shield":xe(t,e,69,n,.08),Ge(t,e,76,n+.045,.075,!0),Ge(t,e,81,n+.095,.08,!0);break;case"torch":Ve(t,e,n,.24,950,1.1,.055),[65,69,72,77,81,84].forEach((o,c)=>{xe(t,e,o,n+c*.06,.085),c>=2&&Ge(t,e,o,n+c*.06+.02,.072,!0)});break}}function Wt(t,e){if(typeof window>"u"||!window.AudioContext)return null;let i=typeof e=="number"&&e>=1&&e<=5&&e!==Ke;if(i&&typeof e=="number"&&(Ke=e,We=0),Dt=t,ue)i&&It();else{let o=ue=new AudioContext;L=o.createGain(),L.gain.value=t?.68:0,L.connect(o.destination),O=o.createGain(),O.gain.value=.85,O.connect(o.destination);let c=o.createDelay(.6);c.delayTime.value=.26;let s=o.createGain();s.gain.value=.22;let l=o.createBiquadFilter();l.type="lowpass",l.frequency.value=1500,ze=o.createGain(),ze.gain.value=.26,ze.connect(c),c.connect(l),l.connect(s),s.connect(c),l.connect(L),It()}let n=ue;return n.resume().catch(()=>{}),L&&L.gain.setTargetAtTime(t?.68:1e-4,n.currentTime,.08),n}function Vt(t,e,i){let n=Wt(t,i);n&&O&&he(n,O,e)}function Je(t,e,i){let n=Wt(t,i);!n||!e||!O||(e>=90?he(n,O,"torch"):e>=80?he(n,O,"correct"):e>=72?he(n,O,"shield"):e<=52?he(n,O,"retry"):he(n,O,"tap"))}function Me(t){return[1,2,3,4,5].map(e=>t.cleared.includes(e)||H[e-1].every(i=>t.mastered.includes(i)))}function $i(t){let e=t.tutorial.levels.filter(n=>n===3).length,i=Me(t).filter(Boolean).length;return e+t.mastered.length*2+Math.min(10,t.warmups.length)+t.wins.length*2+i*3+Math.min(3,Object.keys(t.inventory).length)}var ne=[{min:0,title:["\u661F\u706B\u5B66\u5F92","Spark Apprentice"],color:"#0284c7"},{min:4,title:["\u70B9\u706F\u5C0F\u5DEB\u5E08","Lantern Keeper"],color:"#0d9488"},{min:10,title:["\u5492\u8BED\u5DE7\u5320","Spell Builder"],color:"#16a34a"},{min:18,title:["\u661F\u56FE\u9886\u822A\u5458","Star Navigator"],color:"#d97706"},{min:28,title:["\u9B54\u6CD5\u5854\u63A2\u9669\u5BB6","Tower Explorer"],color:"#7c3aed"},{min:40,title:["\u5B66\u9662\u5927\u9B54\u6CD5\u5E08","Grand Academy Wizard"],color:"#dc2626"}];function ut(t){let e=$i(t),i=0;for(let o=0;o<ne.length;o++)e>=ne[o].min&&(i=o);let n=i<ne.length-1?ne[i+1].min:ne[i].min;return{level:i+1,points:e,nextAt:n,title:ne[i].title,color:ne[i].color}}function pe(t){let e=t.tutorial.levels.filter(o=>o===3).length,i=Me(t),n=i.every(Boolean);return[{id:"first-lantern",title:["\u7B2C\u4E00\u7C07\u706B\u5149","First Flame"],desc:["\u70B9\u4EAE\u5165\u95E8\u8BFE\u7684\u7B2C 1 \u76CF\u9B54\u6CD5\u706F","Light your very first starter lantern"],earned:e>=1,color:"#f59e0b",accent:"#fef3c7",icon:"flame"},{id:"all-lanterns",title:["\u516B\u706F\u5927\u5E08","Lantern Master"],desc:["\u70B9\u4EAE\u70DB\u5149\u5854\u7684\u5168\u90E8 8 \u76CF\u5165\u95E8\u706F","Light all 8 starter lanterns at Candlekeep"],earned:e===8,color:"#ea580c",accent:"#ffedd5",icon:"lanterns"},{id:"warmup-hero",title:["\u7231\u601D\u8003\u7684\u5C0F\u5DEB\u5E08","Curious Thinker"],desc:["\u5B8C\u6210 3 \u9053\u6545\u4E8B\u8BFE\u91CC\u7684\u96F6\u6253\u5B57\u70ED\u8EAB\u9898","Solve 3 zero-typing story warm-ups"],earned:t.warmups.length>=3,color:"#0284c7",accent:"#e0f2fe",icon:"spark"},{id:"year-1",title:["\u70DB\u5149\u5854\u706B\u70AC","Candlekeep Torch"],desc:["\u901A\u5173\u7B2C 1 \u5B66\u5E74\uFF0C\u70B9\u4EAE\u70DB\u5149\u5854\u706B\u70AC","Clear Year 1 to light Candlekeep's beacon"],earned:i[0],year:1,color:"#e11d48",accent:"#ffe4e6",icon:"torch"},{id:"year-2",title:["\u661F\u56FE\u5E93\u706B\u70AC","Star Archive Torch"],desc:["\u901A\u5173\u7B2C 2 \u5B66\u5E74\uFF0C\u70B9\u4EAE\u661F\u56FE\u5E93\u706B\u70AC","Clear Year 2 to light Star Archive's beacon"],earned:i[1],year:2,color:"#0d9488",accent:"#ccfbf1",icon:"torch"},{id:"year-3",title:["\u8BB0\u5FC6\u5821\u706B\u70AC","Echo Fort Torch"],desc:["\u901A\u5173\u7B2C 3 \u5B66\u5E74\uFF0C\u70B9\u4EAE\u8BB0\u5FC6\u5821\u706B\u70AC","Clear Year 3 to light Echo Fort's beacon"],earned:i[2],year:3,color:"#16a34a",accent:"#dcfce7",icon:"torch"},{id:"year-4",title:["\u79D8\u8BED\u53CC\u5854\u706B\u70AC","Twin Spires Torch"],desc:["\u901A\u5173\u7B2C 4 \u5B66\u5E74\uFF0C\u70B9\u4EAE\u79D8\u8BED\u53CC\u5854\u706B\u70AC","Clear Year 4 to light Twin Spires' beacon"],earned:i[3],year:4,color:"#7c3aed",accent:"#ede9fe",icon:"torch"},{id:"year-5",title:["\u5929\u7A79\u57CE\u706B\u70AC","Sky Citadel Torch"],desc:["\u901A\u5173\u7B2C 5 \u5B66\u5E74\uFF0C\u70B9\u4EAE\u5929\u7A79\u57CE\u706B\u70AC","Clear Year 5 to light Sky Citadel's beacon"],earned:i[4],year:5,color:"#2563eb",accent:"#dbeafe",icon:"torch"},{id:"first-duel",title:["\u62A4\u76FE\u5C0F\u52C7\u58EB","Shield Weaver"],desc:["\u5728\u5B88\u62A4\u517D\u51B3\u6597\u4E2D\u8D62\u5F97\u7B2C 1 \u573A\u80DC\u5229","Win your first Guardian Duel"],earned:t.wins.length>=1,color:"#059669",accent:"#d1fae5",icon:"shield"},{id:"duel-champ",title:["\u5B88\u62A4\u517D\u51A0\u519B","Guardian Champion"],desc:["\u8D62\u5F97\u5168\u90E8 5 \u5EA7\u5C9B\u5C7F\u7684\u5B88\u62A4\u517D\u51B3\u6597","Win Guardian Duels on all 5 islands"],earned:t.wins.length>=5,color:"#b45309",accent:"#fef3c7",icon:"shield"},{id:"spell-inventor",title:["\u5492\u8BED\u53D1\u660E\u5BB6","Spell Inventor"],desc:["\u5728\u5492\u8BED\u5DE5\u574A\u91CC\u6536\u85CF 1 \u4E2A\u81EA\u5DF1\u7684\u5492\u8BED","Save a custom spell in the Spell Studio"],earned:Object.keys(t.inventory).length>=1,color:"#9333ea",accent:"#f3e8ff",icon:"wand"},{id:"grand-wizard",title:["\u9B54\u6CD5\u5B66\u9662\u4F20\u5947","Academy Legend"],desc:["\u70B9\u4EAE\u5168\u90E8 5 \u5EA7\u5C9B\u5C7F\u7684\u5B66\u9662\u706B\u70AC\uFF01","Light all 5 Island Beacons across the Academy!"],earned:n,color:"#d97706",accent:"#fef08a",icon:"crown"}]}function Te(t){return pe(t).filter(e=>e.earned).map(e=>e.id)}function pt(t,e){let i=t.earned?t.accent:"#eef2f6",n=t.earned?t.color:"#cbd5e1",o=t.earned?t.color:"#94a3b8",c=t.title[e],s="";switch(t.icon){case"flame":s=`<path d="M36 16c4 7 11 11 11 20a11 11 0 1 1-22 0c0-6 4-11 7-15 0 4 2 6 4 6 0-5 0-8 0-11z" fill="${o}"/><path d="M36 28c2 4 5 6 5 10a5 5 0 1 1-10 0c0-3 2-6 5-10z" fill="#fde047"/>`;break;case"lanterns":s=`<path d="M27 20h18l3 8-4 22H28l-4-22z" fill="${o}" opacity="0.22" stroke="${o}" stroke-width="2.5"/><path d="M23 28h26M26 50h20M33 20v-4h6v4" stroke="${o}" stroke-width="2.5" stroke-linecap="round"/><path d="M36 31c4 5 5 12 0 14-5-2-4-9 0-14z" fill="#f59e0b"/>`;break;case"spark":s=`<path d="M36 14l4.5 14.5L55 33l-14.5 4.5L36 52l-4.5-14.5L17 33l14.5-4.5z" fill="${o}"/><circle cx="51" cy="20" r="3" fill="#f59e0b"/>`;break;case"torch":s=`<path d="M31 35h10l-3 19h-4z" fill="${o}"/><path d="M27 33h18l-2 4H29z" fill="${o}"/><path d="M36 14c5 6 9 10 9 15a9 9 0 1 1-18 0c0-5 4-9 9-15z" fill="#f59e0b"/><path d="M36 20c3 4 5 6 5 9a5 5 0 1 1-10 0c0-3 2-5 5-9z" fill="#fef08a"/>${t.year?`<circle cx="52" cy="52" r="10" fill="${o}"/><text x="52" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${t.year}</text>`:""}`;break;case"shield":s=`<path d="M36 15l17 6v13c0 10-7 17-17 21-10-4-17-11-17-21V21z" fill="${o}" opacity="0.2" stroke="${o}" stroke-width="3"/><path d="M36 24l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="${o}"/>`;break;case"wand":s=`<path d="M21 51l22-22" stroke="${o}" stroke-width="5" stroke-linecap="round"/><path d="M46 16l2.5 6.5L55 25l-6.5 2.5L46 34l-2.5-6.5L37 25l6.5-2.5z" fill="#f59e0b"/>`;break;case"crown":s=`<path d="M18 46l4-20 9 9 5-14 5 14 9-9 4 20z" fill="#f59e0b" stroke="${o}" stroke-width="2.5" stroke-linejoin="round"/><rect x="20" y="46" width="32" height="6" rx="3" fill="${o}"/>`;break}return`<svg viewBox="0 0 72 72" class="badge-svg" font-family="system-ui, -apple-system, PingFang SC, sans-serif" role="img" aria-label="${c}">
    <circle cx="36" cy="36" r="32" fill="${i}" stroke="${n}" stroke-width="3.5"/>
    ${t.earned?`<circle cx="36" cy="36" r="27" fill="none" stroke="${n}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.55"/>`:""}
    ${s}
  </svg>`}var Gt=new Promise((t,e)=>{let i=indexedDB.open("sicp-academy",1);i.onupgradeneeded=()=>i.result.createObjectStore("academy"),i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)});async function Yt(){let t=await Gt;return new Promise((e,i)=>{let n=t.transaction("academy").objectStore("academy").get("save");n.onsuccess=()=>e(n.result),n.onerror=()=>i(n.error)})}async function Kt(t){let e=await Gt;return new Promise((i,n)=>{let o=e.transaction("academy","readwrite");o.oncomplete=()=>i(),o.onabort=()=>n(o.error),o.objectStore("academy").put(t,"save")})}function mt(t,e){let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e],{type:"text/plain;charset=utf-8"})),i.download=t,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),5e3)}function zi(t){let e=4294967295;for(let i=0;i<t.length;i++){e^=t[i];for(let n=0;n<8;n++)e=e>>>1^(e&1?3988292384:0)}return(e^4294967295)>>>0}function Zt(t){let e=new TextEncoder,i=[],n=[],o=0,c=0;for(let[p,z]of Object.entries(t)){let w=e.encode(p),y=e.encode(z),b=zi(y),T=new Uint8Array(30+w.length+y.length),k=new DataView(T.buffer);k.setUint32(0,67324752,!0),k.setUint16(4,20,!0),k.setUint16(6,2048,!0),k.setUint32(14,b,!0),k.setUint32(18,y.length,!0),k.setUint32(22,y.length,!0),k.setUint16(26,w.length,!0),T.set(w,30),T.set(y,30+w.length),i.push(T);let C=new Uint8Array(46+w.length),A=new DataView(C.buffer);A.setUint32(0,33639248,!0),A.setUint16(4,20,!0),A.setUint16(6,20,!0),A.setUint16(8,2048,!0),A.setUint32(16,b,!0),A.setUint32(20,y.length,!0),A.setUint32(24,y.length,!0),A.setUint16(28,w.length,!0),A.setUint32(42,o,!0),C.set(w,46),n.push(C),o+=T.length,c++}let s=n.reduce((p,z)=>p+z.length,0),l=new Uint8Array(22),f=new DataView(l.buffer);f.setUint32(0,101010256,!0),f.setUint16(8,c,!0),f.setUint16(10,c,!0),f.setUint32(12,s,!0),f.setUint32(16,o,!0);let u=new Uint8Array(new ArrayBuffer(o+s+22)),h=0;for(let p of[...i,...n,l])u.set(p,h),h+=p.length;return u}var $=t=>document.querySelector(t),x=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function U(t,e){let i=new DOMParser().parseFromString(e,"text/html");for(let n of Array.from(i.body.querySelectorAll("script,iframe,object,embed")))n.remove();for(let n of Array.from(i.body.querySelectorAll("*")))for(let o=n.attributes.length-1;o>=0;o--){let c=n.attributes.item(o);c&&(c.name.toLowerCase().startsWith("on")||/^\s*javascript:/i.test(c.value))&&n.removeAttribute(c.name)}t.replaceChildren(...Array.from(i.body.childNodes))}var d=(t,e,i="")=>`<button type="button" data-act="${x(t)}" class="${i}">${x(e)}</button>`,Z=(t,e,i)=>`<div class="metric"><span>${i}</span> <b>${t} / ${e}</b><progress value="${t}" max="${e}"></progress></div>`,ei,q,Q,D,ke,X,a=Pt(),r=t=>ke[t]?.[a.lang]??t,nt=t=>q.find(e=>e.id===t),me=t=>a.lang?nt(t).title:Q[t][0],ae=t=>q.find(e=>Object.prototype.hasOwnProperty.call(e.exercises,t)),qe=t=>t+" \xB7 "+D[t][a.lang],ti=[1,2,3,4,5],re=$("dialog"),Le="",bt="local-model",J="",v="map",g=1,m="",Ee=!1,Xe="",M=0,Qe=!1,be=!1,zt=0,kt=!1,et={},S=$e(1),Re=[],_,F=0,Jt=0,Qt=0,tt=new Set;function j(t,e=g){a.sfx?Vt(a.music,t,e):Je(a.music,0,e)}function Si(t){let e=document.querySelector("#celebrate");if(!e||!t.length)return;let i=t.find(c=>c.year)??t[0],n=i.year?r("torchCelebration"):r("badgeUnlocked"),o=Array.from({length:18},(c,s)=>{let l=(s*5.7+3)%96,f=(s%6*.12).toFixed(2),u=["\u2726","\u2605","\u2728","\u{1F525}"][s%4],h=["#f59e0b","#10b981","#3b82f6","#ef4444","#8b5cf6"][s%5];return`<span class="confetti-star" style="left:${l}%;animation-delay:${f}s;color:${h}">${u}</span>`}).join("");U(e,`${o}<div class="celebrate-card">
      ${pt(i,a.lang)}
      <div>
        <h3>\u2605 ${x(n)}</h3>
        <p><b>${x(i.title[a.lang])}</b> \u2014 ${x(i.desc[a.lang])}</p>
        <div class="row">${d("badges","\u{1F3C6} "+r("viewBadges"),"active")}${d("dismissCelebrate",r("close"))}</div>
      </div>
    </div>`),j("torch",i.year??g),clearTimeout(Qt),Qt=window.setTimeout(()=>{e.textContent=""},6200)}function Ne(){let t=pe(a).filter(i=>i.earned),e=t.filter(i=>!tt.has(i.id));for(let i of t)tt.add(i.id);e.length&&Si(e)}var K=()=>a.topic,P=()=>v==="tutorial"?"lantern."+le():v==="task"?"q"+m:v==="lesson"?"l"+K():v==="lab"&&J?"project."+J:v,St=()=>v==="tutorial"?ve[le()].starter:v==="lab"&&J?Tt[J]:v==="task"?N[m]?.[0]??"":v==="battle"?`(if (= (remainder round 3) 0)
    -12
    12)`:Q[K()][3];function R(){return a.drafts[P()]??St()}function E(t){$("#notice").textContent=t,clearTimeout(Jt),Jt=window.setTimeout(()=>$("#notice").textContent="",4500)}function ge(){Kt(a).catch(()=>E(r("saveError")))}function oe(t,e){t.includes(e)||t.push(e)}function W(t){Ae++,$("#book").textContent="",v=t,je=_e=Pe=it=!1,Le="",_=void 0,M=0,Qe=!1,be=!1,zt=0,et={},re.close(),Y(),window.scrollTo(0,0)}function ii(t,e="",i=!1){if(!i&&!dt(a,t))return re.close(),E(r("locked"));a.topic=t,g=Number(t[0]),Je(a.music,0,g),m=e,Ee=i,W(e&&a.read.includes(t)?"task":"lesson")}function Be(t,e=!1){ii(ae(t).id,t,e)}function ni(t){return H[t-1].find(e=>!a.mastered.includes(e))??H[t-1][0]}function Mi(){document.documentElement.lang=a.lang?"en":"zh-CN",document.title=r("title");let t=pe(a).length,e=Te(a).length;U($("header"),`<div class="brand"><img src="icon.svg" alt="">${r("title")}</div>
 <nav>${["map","catalog","lab","battle"].map(i=>d(i,r(i),v===i?"active":"")).join("")}${d("badges",`\u{1F3C6} ${r("badges")} ${e}/${t}`,"badge-nav")}</nav>
 <div class="tools">${d("mode",r(a.free?"free":"story"),"chip")}${d("lang",r("language"))}${d("tips",r(a.tips?"hide":"help"))}${d("settings","\u2699 "+r("settings"))}</div>`),U($("footer"),[Z(ti.filter(i=>H[i-1].every(n=>a.mastered.includes(n))||a.cleared.includes(i)).length,5,r("progress")),Z(a.mastered.length,Object.keys(N).length,r("mastery")),Z(a.read.length,q.length,r("read")),Z(a.done.length,Object.keys(D).length,r("done"))].join("")+`<a href="credits.txt" target="_blank" rel="noopener">${r("credit")} \u2197</a>`)}var je=!1,_e=!1,Pe=!1,it=!1;function ri(){let t=(e,i="")=>`<section class="guidance" aria-live="polite">
 <b>\u2726 ${r("guide")}</b><p>${x(r(e))}</p>${i}</section>`;if(!a.tips)return"";if(v==="map")return ee(a,g)?H[g-1].every(e=>a.mastered.includes(e))||a.cleared.includes(g)?Fe.some(e=>!a.mastered.includes(e)&&!a.cleared.includes(Number(e[0])))?t("mapDone",d("next",r("next"))):t("victory",d("battle",r("battle"))):t(rt()?"first":"mapTip"):t("locked",d("next",r("next")));if(v==="lab")return t("explore");if(v==="battle")return S.hp?S.foe?t("fight",d("guard",r("applyHint"))):t("victory"):t("defeat",d("guard",r("applyHint")));if(v==="lesson"){let e=m||Object.keys(nt(K()).exercises)[0];return t(e?"startTip":"doneTip",e?d("practiceNow:"+e,r("skipToTask"),"primary"):"")}return a.done.includes(m)?t("moveOn",d("next",r("next")+" \u2192","primary")):m==="1.5"?je?_e?t("tryPredict"):t("tryNormal",d("normal",r("normal"),"primary")):t("tryEager",d("eager",r("eager"),"primary")):N[m]?t(ke["tip"+m]?"tip"+m:N[m][1]?"tipCode":"tipData",d("hint",r("nextHintBtn"))):t("write")}function Ti(){return`<svg viewBox="0 0 320 96" class="duel-art" aria-hidden="true">
  <path d="M0 84L160 56 320 84V96H0Z" fill="#5fb977"/>
  <g fill="#fde68a"><circle cx="42" cy="48" r="10"/><path d="M55 68l12-37 2 1-11 39z"/></g>
  <path d="M23 79l17-28 17 28zM23 44l23-33 1 12 12 21Z" fill="#e05a5a" stroke="#ffd97d" stroke-width="1.5"/>
  <g stroke="#ffffff" stroke-width="2" fill="#3a86a8">
   <path d="M250 75l-9-34-14-18 28 9 15-14 13 14 26-9-13 18-9 34-18 9z"/>
   <path d="M246 45l16 6-3 4zM291 45l-16 6 3 4z" fill="#ffe066"/>
  </g>
  <path class="bolt" d="M66 29l3 9 10 3-10 3-3 9-3-9-10-3 10-3z" fill="#f59e0b"/>
 </svg>`}var ve,B=0,V=-1,ye="",se,Ae=0,le=()=>V>=0?ce[V]:a.tutorial.current,Mt=()=>a.tutorial.levels.filter(t=>t===3).length,rt=()=>g===1&&!a.free&&!a.mastered.includes("1.1")&&!a.cleared.includes(1)&&Mt()<8;function Ci(){let t=Mt(),e=rt(),i=t===8?"tourReview":a.tutorial.levels.some(Boolean)?"tourResume":"tourStart";return`<div class="tour-entry">
  ${Z(t,8,r("lanterns"))}
  ${d("tour",r(i)+" \u2192",e?"primary cue":"")}
  ${d("quiz",r("diagnose"))}
 </div>`}function Ce(t,e=-1,i=!1){e<0&&(a.tutorial.current=t,a.topic="1.1."+(t+1)),g=1,V=e,B=e>=0||i?0:a.tutorial.levels[t],ye="",se=void 0,W("tutorial")}function Li(){let t=le();return`<div class="lanterns">${ve.map((i,n)=>`<button data-act="light:${n}" class="lamp ${a.tutorial.levels[n]===3?"lit":""}" aria-label="${x(me("1.1."+(n+1)))}" aria-current="${t===n?"step":"false"}">
 <svg viewBox="0 0 32 42" aria-hidden="true"><path d="M13 8V6a3 3 0 0 1 6 0v2M5 15l11-8 11 8-3 18H8Z" stroke="currentColor" stroke-width="2" fill="none"/><path d="M3 15h26M6 34h20M11 37h10" stroke="currentColor" stroke-width="3"/><path class="flame" d="M16 17q11 13 0 14-10-1 0-14"/></svg>
 ${n+1}</button>`).join("")}</div><small>${r("routeHelp")}</small>`}function oi(t){let e=Ie(t,a.lang),i=e.ok?"ok":e.extraClose>0?"err":"warn",n=e.ok?"\u2713":"\u26A0";return`<div id="bracket-pill" class="bracket-pill ${i}" aria-live="polite">${n} ${x(e.message)}</div>`}function ai(t){return t.length?`<div class="chip-bar"><small>${x(r("chipsLabel"))}</small>${t.map((e,i)=>`<button type="button" class="code-chip" data-chip="${i}">${x(e)}</button>`).join("")}</div>`:""}var G=[];function Bi(){let t=le(),e=ve[t],i="1.1."+(t+1),n=V>=0,o=se,c=o?.ok,s=B===3||B===2&&c,l=n?r("diagnose")+" \xB7 "+(V+1)+" / "+ce.length:r("tour")+" \xB7 "+i,f=["predict","imitate","create"].map((y,b)=>`<li class="${b<B||c&&b===B?"past":b===B?"here":""}">${b<B||c&&b===B?"\u2713":b+1} ${r(y)}</li>`).join(""),u="",h="";if(o){let y=o.message==="why"?e.why[a.lang]:o.message==="explain"?e.explain[a.lang]:r(o.message),b=o.input?`<code>${x(o.input)}</code> \xB7 ${r("expected")} ${x(o.expected)}<br>`:"";u=`<section role="status" class="remark ${c?"success":"retry"}"><b>${c?"\u2713":"\u21BA"} ${r(B===2&&c?"crystal":c?"correct":n?"notYet":"tryAgain")}</b>
    ${B===2&&c?"":`<p>${B===0?x(r("answered")+" \xB7 "+ye)+"<br>":""}${b}${o.actual?r("actual")+" \xB7 <code>"+x(o.actual)+"</code>":""}</p><p>${x(y)}</p>`}
    ${!c&&t>0&&!n?d("light:"+(t-1),r("recap")+" \xB7 "+me("1.1."+t)):""}</section>`}if(n&&o)c?V<ce.length-1?h=d("quizNext",r("continueStep")+" \u2192","primary cue"):h=`<p>${r("ready")}</p>${d("exercise:1.1",r("chooseTask")+" 1.1 \u2192","primary cue")}`:h=d("light:"+t,r("goReview"),"primary cue");else if(s||B===2&&c){let y=st(a.tutorial);h=y<0?`<p>${r("completeTour")}</p>${d("exercise:1.1",r("chooseTask")+" 1.1 \u2192","primary cue")}`:d("light:"+y,r("oneMore")+" \xB7 "+me("1.1."+(y+1))+" \u2192","primary cue")}else c&&(h=d("tourNext",r("continueStep")+" \xB7 "+r(B===0?"imitate":"create")+" \u2192","primary cue"));let p=e.diagram?de(e.diagram,a.lang):"",z=`<article class="tutor"><div class="eyebrow">${l}</div>
 <h2>${x(me(i))}</h2>
 ${n?"":`<ol class="stages">${f}</ol>`}
 <div class="mentor"><img src="professor.svg" alt=""><b>${r("prof")}</b></div>
 <p>${x(n?r("diagnosticIntro"):e.intro[a.lang])}</p>
 ${n?"":p}
 ${n||B===0?"":`<details class="review" ${B===1?"open":""}><summary>${r("exampleSteps")}</summary><pre>${x(e.demo)}</pre><p>${x(e.why[a.lang])}</p></details>`}
 ${Li()}
 <div class="row">${d("exercise:1.1",r("chooseTask")+" 1.1")}${n?d("tour",r("tourStart")):d("quiz",r("diagnose"))}</div>
 </article>`,w="";if(G=[],B<2){let y=B===0,b=(y?e.predict:e.options).map((k,C)=>`<button class="${ye===k?c?"hit":"miss":""}" data-act="pick:${C}" ${c||n&&o?"disabled":""}>${x(k)}</button>`).join(""),T=y?x(e.demo):x(e.practice).replace("_","<mark>"+x(ye||"_")+"</mark>");w=`<h3>${y?r("guessValue"):r("chooseRune")+" "+e.goal}</h3>
   <pre class="demo">${T}</pre>
   <div class="picks ${h?"":"cue"}">${b}</div>`}else{G=e.chips??[];let y=e.cases.map(([k,C,A])=>`<code>${e.call?"("+k+" "+C+")":k+" = "+C} \u2192 ${A}</code>`).join(""),b=e.setup?"<pre>"+x(e.setup)+"</pre>":"",T=`<section class="hint-panel">
      <div class="hint-head"><b>\u2726 ${r("hintLadder")}</b><span class="hint-free">${r("hintFreeBadge")}</span></div>
      <div class="row">${d("hint",M<3?r("nextHintBtn")+" ("+M+"/3)":r("hideHintsBtn"))}</div>
      ${M>=1?`<div class="hint-step"><span class="hint-badge">${r("hintLevel2")}</span><p>${x((e.steps??e.hint)[a.lang])}</p></div>`:""}
      ${M>=2?`<div class="hint-step"><span class="hint-badge">${r("hintLevel3")}</span><pre>${x(e.skeleton||e.solution)}</pre><p>${x(e.hint[a.lang])}</p>${e.skeleton?d("fillTutSkeleton",r("fillSkeleton"),"active"):""}</div>`:""}
      ${M>=3?`<div class="hint-step"><span class="hint-badge">${r("hintLevel4")}</span><pre>${x(e.solution)}</pre><p>${x((e.walkthrough??e.why)[a.lang])}</p><small>${r("reveal")}</small></div>`:""}
    </section>`;w=`<h3>${r("writeSpell")}</h3><p>${x(e.prompt[a.lang])}</p>${b}
   <small>${r("testInputs")}</small><div class="samples">${y}</div>
   ${s?`<pre class="demo">${x(R())}</pre>`:`<small>${e.starter?r("fillBlank"):r("writeHere")}</small>
   ${oi(R())}
   <textarea id="code" spellcheck="false" maxlength="10000" aria-label="Scheme" placeholder="${r("writeHere")}">${x(R())}</textarea>
   ${ai(G)}
   <div class="row">${d("checkSpell",r("testSpell"),c?"":"primary cue")}</div>
   ${T}`}`}return z+`<article class="spell-practice">${w}<div id="feedback" aria-live="polite">${u}${h}</div>
 ${s?d("repeat",r("reviewStep")):""}</article>`}async function Xt(t){if(we||v!=="tutorial"||B>2||V>=0&&se)return;let e=le(),i=ve[e],n=t===void 0?R():(B===0?i.predict:i.options)[t],o=++Ae;we=!0,$("#feedback").textContent=r("loading");try{let c=await Lt(i,B,n,s=>li(s,!1));if(o!==Ae||v!=="tutorial")return;if(se=c,ye=n,V<0&&c.ok){let s=a.tutorial;s.levels[e]=Math.max(s.levels[e],B+1)}Y(),j(c.ok?"correct":"retry",g),Ne(),$("#feedback").scrollIntoView?.({block:"nearest"})}catch(c){o===Ae&&($("#feedback").textContent=String(c))}finally{we=!1}}function Ai(){let t=Me(a),e=ut(a),i=Ze(g);$("canvas").dataset.year=String(g),$("canvas").dataset.torches=t.map((l,f)=>l?f+1:0).filter(Boolean).join(","),U($("#markers"),ie.map(([l,f],u)=>`<div style="left:${l}%;top:${f}%">${d("year:"+(u+1),(t[u]?"\u{1F525} ":ee(a,u+1)?u+1+"  ":"\u25C7 ")+r("gate"+(u+1)),g===u+1?"chosen":"")}</div>`).join("")+ie.map(([l,f],u)=>'<button class="building" aria-label="'+r("gate"+(u+1))+'" style="left:'+l+"%;top:"+(f-5)+'%" data-act="year:'+(u+1)+'"></button>').join("")+'<span class="maphelp">'+r("select")+"</span>");let n=ni(g),o=H[g-1],c=t.every(Boolean),s=t.map((l,f)=>`<div class="torch-chip ${l?"lit":""}" title="${x(r("gate"+(f+1)))}">${l?"\u{1F525}":"\u25CB"} ${f+1}</div>`).join("");U($("aside"),`<div class="eyebrow">\u2726 ${r("year")} 0${g} / 05 \xB7 \u266A ${x(i.label[a.lang])}</div>
 <h1>${r("gate"+g)}</h1><h3>${me(String(g))}</h3><p>${r(c?"graduated":"story"+g)}</p>
 <div class="rank-card">
   <div class="rank-head">
     <span class="rank-pill" style="background:${e.color}">\u2605 ${x(e.title[a.lang])}</span>
     ${d("badges",`\u{1F3C6} ${Te(a).length}/${pe(a).length}`,"badge-nav")}
   </div>
   <div class="torch-row">${s}</div>
 </div>
 ${Z(o.filter(l=>a.mastered.includes(l)).length,o.length,r("main"))}
 ${ri()}${g===1?Ci():""}<div class="quest">${ee(a,g)?`<b>${r("task")} ${x(qe(n))}</b>${d("exercise:"+n,r("study")+"   \u2192",rt()?"":"primary")}`:r("locked")}</div>
 <div class="row">${d("shelf:"+g,r("choose"))}${d("exam",r("skip"))}${d("battle",r("battle"))}</div>
 <small>\u2727 ${r("stone")} \xD7 ${a.wins.length}</small>`)}function Ei(){let t=ut(a),e=pe(a),i=e.filter(s=>s.earned).length,n=Me(a),o=t.points>=t.nextAt?r("maxRank"):`${r("nextRank")}: ${t.points} / ${t.nextAt}`,c=e.map(s=>`<div class="badge-card ${s.earned?"earned":"locked"}">
        ${pt(s,a.lang)}
        <b>${x(s.title[a.lang])}</b>
        <small>${x(s.desc[a.lang])}</small>
        <span class="badge-status ${s.earned?"yes":"no"}">${s.earned?"\u2713 "+r("earned"):r("lockedBadge")}</span>
      </div>`).join("");ot(`<h2>\u{1F3C6} ${r("badgeWall")} (${i} / ${e.length})</h2>
    <div class="badge-hero">
      <div class="rank-head">
        <span class="rank-pill" style="background:${t.color}">\u2605 ${r("wizardRank")} \xB7 ${x(t.title[a.lang])}</span>
        <small>${x(o)}</small>
      </div>
      <div class="torch-row">${n.map((s,l)=>`<div class="torch-chip ${s?"lit":""}">${s?"\u{1F525}":"\u25CB"} ${x(r("gate"+(l+1)))} \xB7 ${r(s?"torchLit":"torchUnlit")}</div>`).join("")}</div>
    </div>
    <div class="badge-grid">${c}</div>`)}function ot(t){U(re,`<div class="dialogTop">${d("close","\xD7  "+r("close"))}</div>`+t),re.open||re.showModal()}function Ri(){let t=fe(X,v==="task"?ae(m).id:K(),v==="task"?m:""),e=t.cards.map(i=>`<div class="hint-step">
        <h3>${x(i.title[a.lang])}</h3>
        <p>${x(i.body[a.lang])}</p>
        ${i.code?`<pre>${x(i.code)}</pre>`:""}
        ${i.callout?`<div class="magic-rule">\u2726 ${x(i.callout[a.lang])}</div>`:""}
      </div>`).join("");ot(`<h2>${r("cheatSheet")} \xB7 ${x(t.title[a.lang])}</h2>
    ${de(t.diagram,a.lang)}
    ${e}`)}function gt(t=0){let e=a.parentMode||kt;ot(`<h2>${r("catalog")}</h2>
  <div class="row">${d("catalog",r("all"))}${ti.map(o=>d("shelf:"+o,r("year")+" "+o,o===t?"active":"")).join("")}</div>
  <div class="row">${!t||t===1?d("tour",r("tour")+" \xB7 1.1","active"):""}${d("toggleVault:"+t,r(e?"kidShelfOnly":"showFullVault"))}</div>
  <input id="search" type="search" placeholder="${r("search")}"><div id="entries"></div>`);let i=$("#search");function n(){let o=i.value.toLowerCase().trim();U($("#entries"),q.filter(c=>!t||Number(c.id[0])===t).map(c=>{let s=!o||[c.id,c.title,Q[c.id][0]].join(" ").toLowerCase().includes(o),l=Object.keys(c.exercises).filter(f=>!e&&!N[f]?!1:s||[f,...D[f].slice(0,2)].join(" ").toLowerCase().includes(o));return!l.length&&(!e||!s)?"":`<div class="entry">${d("lesson:"+c.id,(dt(a,c.id)?a.read.includes(c.id)?"\u2713 ":"":"\u25C7 ")+c.id+" "+me(c.id),"link")}
    ${l.map(f=>{let u=Ue(f);return d("exercise:"+f,(a.done.includes(f)?"\u2713 ":"")+"["+r(u)+"] "+qe(f),"sub")}).join("")}</div>`}).join("")||r("noMatch"))}i.oninput=n,n()}function yt(){let t=Ye.map(n=>d(`previewBgm:${n.year}`,`\u266A ${n.label[a.lang]}`,g===n.year?"active":"")).join("");ot(`<h2>${r("settings")}</h2>
  <div class="row">${d("music",r("music")+" \xB7 "+r(a.music?"on":"off"))}${d("sound",r("sound")+" \xB7 "+r(a.sfx?"on":"off"))}</div>
  <div class="rank-card">
    <small><b>\u266A ${a.lang?"Chapter BGM Jukebox (Try Each Chapter's Music!)":"\u5206\u7AE0\u80CC\u666F\u97F3\u4E50\u70B9\u5531\u673A\uFF08\u70B9\u51FB\u8BD5\u542C\u6BCF\u4E00\u7AE0\u4E13\u5C5E\u914D\u4E50\uFF09"}</b></small>
    <div class="row">${t}</div>
    <small><b>\u{1F50A} ${a.lang?"Try Kid-Friendly Sound Effects":"\u8BD5\u542C 10 \u5C81\u4E13\u5C5E\u8DA3\u5473\u97F3\u6548"}</b></small>
    <div class="row">
      ${d("previewSfx:page",a.lang?"Page Flip":"\u7FFB\u9875\u58F0")}
      ${d("previewSfx:chip",a.lang?"Code Block":"\u79EF\u6728\u5494\u54D2")}
      ${d("previewSfx:hint",a.lang?"Magic Hint":"\u63D0\u793A\u661F\u94C3")}
      ${d("previewSfx:correct",a.lang?"Success!":"\u8FC7\u5173\u6B22\u547C")}
      ${d("previewSfx:retry",a.lang?"Try Again":"\u8F7B\u67D4\u91CD\u8BD5")}
      ${d("previewSfx:torch",a.lang?"Torch Fanfare!":"\u706B\u70AC\u5E86\u5178")}
    </div>
  </div>
  <div class="row">${d("export",r("export"))}${d("import",r("import"))}<input id="file" hidden type="file" accept=".json"></div>
  <div class="parent-card">
    <div class="row">${d("parentMode",r("parentMode")+" \xB7 "+r(a.parentMode?"on":"off"),a.parentMode?"active":"")}</div>
    <small>${r("parentModeDesc")}</small>
  </div>
  ${a.parentMode?`<label>${r("endpoint")}<input id="endpoint" type="url" value="${x(Xe)}" placeholder="http://localhost:1234/v1/chat/completions"></label>
         <label>${r("model")}<input id="model" value="${x(bt)}"></label>
         <p>${r("privacy")}</p>`:""}`);let e=document.querySelector("#endpoint");e&&(e.oninput=n=>Xe=n.target.value.trim());let i=document.querySelector("#model");i&&(i.oninput=n=>bt=n.target.value.trim()),$("#file").onchange=async n=>{let o=n.target.files?.[0];if(o)try{if(o.size>2e7)throw Error();let c=ct(JSON.parse(await o.text()),q);if(!confirm(r("replace")))return;a=c,tt=new Set(Te(a)),g=Number(a.topic[0]),S=$e(g),Re=[],W("map")}catch{E(r("invalid"))}}}function si(t,e=!1){if(!a.parentMode)return"";let i=e?ae(t).exercises[t]:nt(t).reading,n=a.reader===0?"":'<pre lang="en">'+x(i)+"</pre>",o=a.reader===1?"":'<pre lang="zh-CN">'+At(ei,t,e,x)+"</pre>";return`<details id="reading" ${a.depth===2?"open":""}>
 <summary>${r(e?"source":"reader")} \xB7 ${r(["zh","en","both"][a.reader])}</summary>
 <div class="row" aria-label="${r("menu")}">${["en","zh","both"].map((c,s)=>d("reader:"+[1,0,2][s],r(c),[1,0,2][s]===a.reader?"active":"")).join("")}</div>
 ${o?"<small>"+r("machineNote")+"</small>":""}
 <div class="pages">${n}${o}</div></details>`}function Ni(){return'<div class="choices"><b>'+r("idea")+"</b>"+qt(m,D).map(t=>d("idea:"+t,D[t][2+a.lang],Le===t?t===m?"hit":"miss":"")).join("")+(Le?"<p>"+r(Le===m?"right":"wrong")+"</p>":"")+"<small>"+r("openGrade")+"</small></div>"}function ji(){let t=nt(K()),e=fe(X,t.id,m),i=Math.max(0,Math.min(e.cards.length-1,zt)),n=e.cards[i],o=q[q.indexOf(t)+1],c=q[q.indexOf(t)-1],s=m?[m]:Object.keys(t.exercises),l=e.cards.map((h,p)=>`<button type="button" class="story-dot ${p===i?"here":""}" data-act="card:${p}">${p+1} / ${e.cards.length}</button>`).join(""),f=e.warmups.map((h,p)=>{let z=e.id+":"+p,w=et[z],y=w===h.answer,b=h.kind==="fill"?x(h.code).replace("_","<mark>"+x(w||"_")+"</mark>"):x(h.code);return`<div class="warmup-box">
        <h3>\u2726 ${r("warmupTitle")} (${p+1}/${e.warmups.length})</h3>
        <p>${x(h.prompt[a.lang])}</p>
        <pre>${b}</pre>
        <div class="warmup-picks">${h.options.map((T,k)=>`<button type="button" data-act="warmup:${p}:${k}" class="${w===T?T===h.answer?"hit":"miss":""}">${x(T)}</button>`).join("")}</div>
        ${w?`<div class="warmup-msg ${y?"ok":"no"}">${y?"\u2713 ":"\u21BA "}${x((y?h.rightMsg:h.wrongMsg)[a.lang])}</div>`:""}
      </div>`}).join(""),u=e.warmups.length>0&&e.warmups.every((h,p)=>et[e.id+":"+p]===h.answer);return`<div class="eyebrow">${r("storyCards")} \xB7 ${t.id}</div>
  <h1>${x(e.title[a.lang])}</h1>
  <p>${x(e.story[a.lang])}</p>

  <section class="story-deck">
    <div class="story-dots">${l}</div>
    <div class="story-card">
      <h3>${x(n.title[a.lang])}</h3>
      <p>${x(n.body[a.lang])}</p>
      ${n.diagram?de(n.diagram,a.lang):""}
      ${n.code?`<pre>${x(n.code)}</pre>`:""}
      ${n.callout?`<div class="magic-rule">\u2726 ${x(n.callout[a.lang])}</div>`:""}
    </div>
    <div class="story-nav">
      ${i>0?d("card:"+(i-1),r("prevCard")):"<span></span>"}
      ${i<e.cards.length-1?d("card:"+(i+1),r("nextCard"),"active"):s.length?d("practiceNow:"+s[0],r("chooseTask")+" "+s[0]+" \u2192","primary"):""}
    </div>
  </section>

  ${f}
  ${u?`<div class="warmup-msg ok">\u2605 ${r("warmupDone")}</div>`:""}

  ${t.id.startsWith("1.1.")?`<div class="row">${d("light:"+(Number(t.id.slice(4))-1),r("tour")+" \xB7 "+t.id)}</div>`:""}
  ${si(t.id)}

  <hr><h3>${m?r("task")+" "+m:r("tasks")}</h3>
  ${s.length?`<div class="row">${s.map(h=>d("practiceNow:"+h,r(Ue(h))+" \xB7 "+qe(h),"primary")).join("")}</div>`:"<p>"+r("noTasks")+"</p>"}
  <div class="row">${c?d("lesson:"+c.id,"\u2190 "+r("previous")):""}${o?d("lesson:"+o.id,r("nextLesson")+" \u2192"):""}</div>`}function _i(){let t=ae(m),e=D[m],i=N[m],n=De(X,m,t.id,Q,D,ke);G=n.chips;let o=fe(X,t.id,m);return`<div class="eyebrow">${r(Ue(m))} \xB7 ${r("task")} ${m}</div>
  <h2>${x(e[a.lang])}</h2>
  ${Ee?"<p>"+r("exam")+"</p>":""}
  <div class="row">
    ${d("cheatsheet","\u{1F4D6} "+r("cheatSheet"),"cheatsheet-btn")}
    ${d("review","\u2190 "+r("review"))}
  </div>
  <p>${x(n.story[a.lang])}</p>
  ${de(o.diagram,a.lang)}
  ${si(m,!0)}
  ${m==="1.5"?`<pre>${lt}</pre><div class="row">${d("eager",r("eager"),je?"active":"")}${d("normal",r("normal"),_e?"active":"")}</div>`:""}
  ${m==="1.5"&&je&&_e?`<h3>${r("guess")}</h3><div class="row">${["0 / loop","loop / 0","0 / 0"].map((c,s)=>d("guess:"+s,c)).join("")}</div>`:""}
  ${i?.[1]?`<details open><summary>${r("test")}</summary><pre>${x(i[1])}</pre><small>${r("check")}</small></details>`:""}

  <section class="hint-panel">
    <div class="hint-head">
      <b>\u2726 ${r("hintLadder")}</b>
      <span class="hint-free">${r("hintFreeBadge")}</span>
    </div>
    <div class="row">
      ${d("hint",M<4?r("nextHintBtn")+" ("+M+"/4)":r("hideHintsBtn"),M===0?"active":"")}
      ${M>0?d("hintReset",r("hideHintsBtn")):""}
    </div>
    ${M>=1?`<div class="hint-step"><span class="hint-badge">${r("hintLevel1")}</span><p>${x(n.story[a.lang])}</p></div>`:""}
    ${M>=2?`<div class="hint-step"><span class="hint-badge">${r("hintLevel2")}</span><p>${x(n.steps[a.lang])}</p></div>`:""}
    ${M>=3?`<div class="hint-step"><span class="hint-badge">${r("hintLevel3")}</span><pre>${x(n.skeleton)}</pre><p>${x(n.skeletonNote[a.lang])}</p>${d("fillSkeleton",r("fillSkeleton"),"active")}</div>`:""}
    ${M>=4?`<div class="hint-step"><span class="hint-badge">${r("hintLevel4")}</span><p>${x(n.walkthrough[a.lang])}</p>${i&&$t[m]?`<pre>${x($t[m])}</pre><small>${r("reveal")}</small>`:""}</div>`:""}
  </section>

  ${a.parentMode&&(m==="5.51"||m==="5.52")?d("external",r("external"),"primary"):""}
  ${i?"":Ni()}
  ${a.parentMode&&Xe?d("tutor",r("ai")):""}<div id="reply"></div>
  ${a.done.includes(m)?`<p>\u2605 ${r("done")}</p>${d("next",r("next")+" \u2192","primary")}`:""}`}function Pi(){let t=!S.hp||!S.foe;return G=[`(if (= (remainder round 3) 0)
    -12
    12)`,"12","-12","round","stone"],`<div class="eyebrow">${r("battle")} \xB7 ${r("round")} ${S.round}</div><h1>${r("gate"+g)}</h1>
  ${Ti()}${Z(S.hp,24,r("health"))}${Z(S.foe,$e(g).foe,r("enemy"))}
  <p><b>${r("incoming")}: ${S.round%3===0?"12 \u26A1":3+g}</b>\u3000\u2727 ${r("stone")} \xD7 ${a.wins.length}</p>
  ${de("duel-shield",a.lang)}
  <section class="hint-panel">
    <div class="hint-head"><b>\u2726 ${r("duelGuide")}</b><span class="hint-free">${r("hintFreeBadge")}</span></div>
    <p>1) ${x(r("duelHint1"))}</p>
    <p>2) ${x(r("duelHint2"))}</p>
    <div class="row">${d("guard",r("applyHint"),"active")}</div>
  </section>
  ${t?`<h2>${r(S.hp?"won":"lost")}</h2>`:""}
  ${d("again",r("again"))}<hr>
  ${Re.map((e,i)=>d("replay:"+i,r("replay")+" "+(i+1)+" \xB7 "+e.state)).join("")}
  <pre id="playback"></pre>`}function Hi(){return G=["(+ _ _)","(* _ _)",`(define (_ x)
  _)`,"(if (= _ _) _ _)","(map _ _)"],`<div class="eyebrow">S C H E M E \xB7 ${r("lab")}</div><h1>${r("collection")}</h1>
 <p>${r("labHelp")}</p>
 <div class="row">${["",...Object.keys(Tt)].map(t=>d("template:"+t,r(t||"lab"),J===t?"active":"")).join("")}</div>
 <div class="row">${d("blank",r("blank"))}${d("example",r("example"))}</div>
 ${Object.keys(a.inventory).map(t=>`<div class="row">${d("load:"+t,t)}${d("merge:"+t,r("combine"))}</div>`).join("")}`}function qi(){let t=v==="battle",e=v==="task";return v==="lesson"&&(G=De(X,m||"1.1",K(),Q,D,ke).chips),`<div class="eyebrow">\u2726 ${r(v==="lesson"?"demo":"code")}</div>
  ${oi(R())}
  <textarea id="code" spellcheck="false" maxlength="200000" aria-label="Scheme" placeholder="${r("draft")}">${x(R())}</textarea>
  ${ai(G)}
  <div class="row">${d("run","\u25B6 "+r(t?"preview":"run"),"active")}${d("debug",r("debug"))}
  ${e?N[m]?d("submit",r("submit"),"primary"):d("mark",r("mark"),"primary"):""}
  ${t&&S.hp&&S.foe?d("cast",r("cast"),"primary"):""}
  ${d("reset",r("reset"))}${t?"":d("order",r(be?"normal":"eager"))}</div>
  <div id="trace"></div>
  <div class="row">${d("save",r("save"))}${d("codeExport",r("projectFile"))}</div>
  ${t?Object.keys(a.inventory).map(i=>d("load:"+i,i)).join(""):""}`}function He(){let t=$("#trace");if(!t)return;let e=_;if(!e){t.textContent="";return}it&&F<e.frames.length-1?t.classList.add("debugging"):t.classList.remove("debugging");let i="";if(e.error||Pe&&v==="task"){let o=jt({error:e.error,actual:e.value,expected:v==="task"?N[m]?.[2]:void 0,source:R()},a.lang);i=`<div class="doctor-box" role="status">
      <b>\u{1FA7A} ${x(o.title)}</b>
      <p>${x(o.body)}</p>
      <p><b>\u2192</b> ${x(o.suggestion)}</p>
    </div>`}U(t,`${it&&F<e.frames.length-1?"<p>"+r("dbgTip")+"</p>":""}
  <pre class="output">${r("result")}\u3000${x(e.output+(e.error||e.value))}\u3000\xB7\u3000${e.steps} ${r("step")}</pre>
  ${i}
  ${e.frames.length?`<small>${r("trace")} ${e.steps>300?r("truncated"):""}</small>
  <div class="row">${d("prevStep","\u25C0")}<input id="slider" type="range" min="0" max="${e.frames.length-1}" value="${F}" aria-label="${r("step")}">${d("nextStep","\u25B6")}</div><pre id="frame"></pre>`:""}`);let n=document.querySelector("#slider");if(n){let o=()=>{F=Number(n.value);let[c,s]=e.frames[F].split("   |  ");U($("#frame"),`<small>${F+1} / ${e.frames.length}</small>   ${x(c)}${s?'<span class="locals">'+r("watch")+" \xB7 "+x(s)+"</span>":""}`),F===e.frames.length-1&&t.classList.remove("debugging")};n.oninput=o,o()}}function vt(t){let e=document.querySelector("#bracket-pill");if(!e)return;let i=Ie(t,a.lang);e.className="bracket-pill "+(i.ok?"ok":i.extraClose>0?"err":"warn"),e.textContent=(i.ok?"\u2713 ":"\u26A0 ")+i.message}function Oi(t){let e=document.querySelector("#code");if(!e)return;let i=e.value,n=e.selectionStart??i.length,o=e.selectionEnd??i.length;if(n===o){let f=i.indexOf("_");f>=0&&!t.includes("_")&&(n=f,o=f+1)}let c=i.slice(0,n)+t+i.slice(o);e.value=c,a.drafts[P()]=c;let s=t.indexOf("_"),l=s>=0?n+s:n+t.length;e.focus(),e.setSelectionRange(l,s>=0?l+1:l),_=void 0,vt(c),He(),ge()}function Y(){let t=document.querySelector("#reading")?.open;if(Mi(),$("#campus").hidden=v!=="map",$("#book").hidden=v==="map",v==="map")$("#book").textContent="",Ai();else if(v==="tutorial"){U($("#book"),Bi());let e=document.querySelector("#code");e&&(e.oninput=()=>{Ae++,se=void 0,$("#feedback").textContent="",a.drafts[P()]=e.value,vt(e.value),ge()})}else{let e=v==="lesson"?ji():v==="task"?_i():v==="battle"?Pi():Hi();U($("#book"),`<article>${ri()}${e}</article><article>${qi()}</article>`),t&&$("#reading")&&($("#reading").open=!0);let i=document.querySelector("#code");i&&(i.oninput=()=>{a.drafts[P()]=i.value,_=void 0,vt(i.value),He(),ge()}),He()}ge()}function li(t,e){return new Promise(i=>{let n=new Worker("worker.js"),o=s=>{clearTimeout(c),n.terminate(),i(s)},c=setTimeout(()=>o({error:r("slow"),frames:[],steps:0,value:"",output:""}),2200);n.onmessage=s=>o(s.data),n.onerror=s=>o({error:s.message,frames:[],steps:0,value:"",output:""}),n.postMessage({source:t,normal:e})})}function ci(t){oe(a.done,m),t&&(oe(a.mastered,m),Ee&&oe(a.cleared,g)),Y(),E(r(t?"pass":"saved")),j("correct",g),Ne()}var we=!1;async function Ii(t){if(we)return;let e=t==="submit",i=t==="cast",n=t==="eager"||t==="normal",o=a,c=P(),s=R(),l=S;(n||i||e)&&(be=t==="normal");let f=n?lt:v==="battle"?`(define round ${S.round}) (define hp ${S.hp}) (define foe ${S.foe}) (define stone ${a.wins.length})
${s}`:s+(e?`
`+N[m][1]:"");we=!0,$("#trace").textContent=r("loading");try{let u=await li(f,be&&!e&&v!=="battle");if(o!==a||P()!==c||R()!==s||l!==S)return;if(_=u,F=0,it=t==="debug",Pe=!1,t==="eager"&&(je=!0),t==="normal"&&(_e=!0),e){if(!u.error&&_t(m,u.value))return ci(!0);Pe=!0,M=Math.max(1,M),j("retry",g),E(r("fail"))}else i||j(u.error?"retry":"run",g);if(!u.error&&v==="lesson"&&Nt(s,St())){for(let h of K().split(".").map((p,z,w)=>w.slice(0,z+1).join(".")))oe(a.read,h);m&&E(r("chooseTask"))}if(!u.error&&i&&S.hp&&S.foe)try{S=Ht(S,g,u.value),Re.push({source:f,result:u,state:u.value+" \u2192 "+S.hp+" / "+S.foe}),S.foe||oe(a.wins,g),j("shield",g),Ne()}catch{j("retry",g),E(r("badSpell"))}Y()}catch(u){E(String(u))}finally{we=!1}}async function Fi(){try{let t=new URL(Xe);if(t.protocol!=="https:"&&!(t.protocol==="http:"&&["localhost","127.0.0.1","[::1]"].includes(t.hostname)))throw Error();if(!confirm(r("consent")+" "+t.href+" ?"))return;let e=$("#reply");e.textContent=r("loading");let i=await fetch(t,{method:"POST",credentials:"omit",redirect:"error",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:bt,messages:[{role:"system",content:"Offer one kid-friendly (age 10) SICP hint without the full answer. Use "+(a.lang?"English":"Simplified Chinese")},{role:"user",content:qe(m)+`
`+R()}]})});if(!i.ok)throw Error();e.textContent=(await i.json()).choices[0].message.content}catch{E(r("offline"))}}function Ui(){let t={...di,"exercise.txt":qe(m)+`
`+ae(m).exercises[m]+`
`+D[m][a.lang+2],"draft.txt":R()},e=document.createElement("a");e.href=URL.createObjectURL(new Blob([Zt(t)],{type:"application/zip"})),e.download="sicp-"+m+".zip",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)}function Di(){let t=Fe.find(e=>!a.mastered.includes(e)&&!a.cleared.includes(Number(e[0])));t?Be(t):W("map")}function wt(t){let e=t.split(":"),i=e[0],n=e[1]??"",o=e[2]??"";i==="music"&&(a.music=!a.music),i==="sound"&&(a.sfx=!a.sfx);let c=i==="year"||i==="previewBgm"?Number(n):g,s={card:"page",hint:"hint",cheatsheet:"hint",fillSkeleton:"chip",fillTutSkeleton:"chip",badges:"hint"};if(i==="previewSfx"){j(n,g);return}if(i==="previewBgm")return g=Number(n),a.music=!0,j("tap",g),Y(),yt();switch(["warmup","idea","dismissCelebrate"].includes(i)||j(s[i]??"tap",c),i){case"badges":return Ei();case"dismissCelebrate":{let l=document.querySelector("#celebrate");l&&(l.textContent="");return}case"tour":{let l=a.tutorial;return Ce(l.levels[l.current]===3&&Mt()<8?st(l):l.current)}case"light":return Ce(Number(n));case"repeat":return Ce(le(),-1,!0);case"quiz":return Ce(ce[0],0);case"quizNext":return Ce(ce[V+1],V+1);case"pick":return void Xt(Number(n));case"checkSpell":return void Xt();case"tourNext":B++,ye="",se=void 0,M=0,window.scrollTo(0,0);break;case"card":zt=Number(n);break;case"warmup":{let l=fe(X,K(),m),f=Number(n),u=Number(o),h=l.warmups[f];if(!h)break;let p=h.options[u];et[l.id+":"+f]=p,p===h.answer?(oe(a.warmups,l.id+":"+f),j("correct",g),Ne()):j("retry",g);break}case"practiceNow":{let l=ae(n).id;for(let f of l.split(".").map((u,h,p)=>p.slice(0,h+1).join(".")))oe(a.read,f);return a.topic=l,g=Number(l[0]),Je(a.music,0,g),m=n,W("task")}case"cheatsheet":return Ri();case"fillSkeleton":{let l=De(X,m,ae(m).id,Q,D,ke);a.drafts[P()]=l.skeleton,_=void 0,E(r("skeletonLoaded"));break}case"fillTutSkeleton":{let l=ve[le()];l.skeleton&&(a.drafts[P()]=l.skeleton,se=void 0,E(r("skeletonLoaded")));break}case"parentMode":return a.parentMode=!a.parentMode,ge(),yt();case"toggleVault":return kt=!kt,gt(Number(n)||0);case"map":case"lab":return W(i);case"tips":a.tips=!a.tips;break;case"guard":a.drafts.battle=`(if (= (remainder round 3) 0)
    -12
    12)`,_=void 0;break;case"guess":a.drafts[P()]=["(list 0 'loop)","(list 'loop 0)","(list 0 0)"][Number(n)],_=void 0,Pe=!1;break;case"catalog":return gt();case"shelf":return gt(Number(n));case"settings":case"music":case"sound":return ge(),yt();case"close":return re.close();case"lang":a.lang=a.lang?0:1;break;case"mode":return a.free=!a.free,Ee=!1,W("map");case"year":g=Number(n);break;case"exam":return ee(a,g)?Be(H[g-1].slice(-1)[0],!0):E(r("end"));case"lesson":return ii(n);case"reader":a.reader=Number(n),Y(),$("#reading").open=!0;return;case"depth":a.depth=Number(n),Y(),$("#reading")&&($("#reading").open=a.depth===2);return;case"exercise":return Be(n);case"practice":return Be(n,Ee);case"review":return W("lesson");case"next":return Di();case"reset":if(a.drafts[P()]&&R()!==St()&&!confirm(r("replaceCode")))return;delete a.drafts[P()],_=void 0;break;case"idea":Le=n,n!==m&&(M=Math.max(1,M)),j(n===m?"correct":"retry",g);break;case"answer":Qe=!Qe;break;case"hint":{M=M>=(v==="tutorial"?3:4)?0:M+1;break}case"hintReset":M=0;break;case"mark":if(!R().trim())return E(r("notReady"));if(M<4&&!Qe){M=4,E(r("compare"));break}return ci(!1);case"tutor":return void Fi();case"order":be=!be,_=void 0;break;case"debug":case"submit":case"run":case"cast":case"normal":case"eager":return void Ii(i);case"prevStep":case"nextStep":return F=Math.max(0,Math.min((_?.frames.length||1)-1,F+(i==="prevStep"?-1:1))),He();case"save":{if(!R().trim())return;let l=prompt(r("name"),"spell-"+(Object.keys(a.inventory).length+1))?.trim();if(!l)return;if(!/^[\p{L}\p{N} _.-]{1,80}$/u.test(l)||l in Object.prototype)return E(r("savedName"));if(Object.prototype.hasOwnProperty.call(a.inventory,l)&&!confirm(r("replace")))return;a.inventory[l]=R(),E(r("saved")),Ne();break}case"template":return J=n,W("lab");case"blank":case"load":case"merge":case"example":v==="lab"&&J&&i!=="merge"&&(J=""),a.drafts[P()]=i==="blank"?"":i==="example"?Q[K()][3]:(i==="merge"?R()+`
`:"")+a.inventory[n],_=void 0;break;case"battle":case"again":return ee(a,g)?(S=$e(g),Re=[],W("battle")):E(r("locked"));case"replay":{let l=Re[Number(n)];_=l.result,F=0,He(),$("#playback").textContent=l.source;return}case"export":return mt("academy.json",JSON.stringify(a));case"import":return $("#file").click();case"codeExport":return mt(P()+".scm",R());case"external":return Ui()}Y()}var Tt,di,$t;async function Wi(){[q,Q,D,ke,di,$t,ei,ve,X]=await Promise.all(["book","lessons","exercises","labels","kit","solutions","zh","tutorial","kids"].map(async t=>(await fetch(t+".json")).json())),Tt=Bt(q);try{let t=await Yt();t&&(a=ct(t,q))}catch{E(r("saveError"))}g=Number(a.topic[0]),tt=new Set(Te(a)),document.addEventListener("keydown",t=>{v!=="map"||re.open||t.altKey||t.ctrlKey||t.metaKey||(["ArrowLeft","ArrowRight"].includes(t.key)?(t.preventDefault(),wt("year:"+((g-1+(t.key==="ArrowRight"?1:4))%5+1))):t.key==="Enter"&&t.target===document.body&&(rt()?wt("tour"):Be(ni(g))))}),document.addEventListener("click",t=>{let e=t.target.closest("button[data-chip]");if(e){let n=Number(e.dataset.chip);G[n]!==void 0&&(j("chip",g),Oi(G[n]));return}let i=t.target.closest("button[data-act]");i&&wt(i.dataset.act)}),Y(),Ft($("canvas")).catch(()=>{$("canvas").hidden=!0}),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>E(r("offlineFail")))}Wi().catch(t=>{$("main").textContent=String(t)});})();
