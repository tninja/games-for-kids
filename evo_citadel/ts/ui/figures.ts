// Original interactive Bioluminescent Bio-Citadel SVG diagram renderer for ALL 108 Figures
// of Building Evolutionary Architectures (2nd Ed.). Zero copyrighted images distributed.

import type { CatalogFigure, Language } from "../types";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function shortCaption(fig: CatalogFigure, lang: Language): string {
  const raw = lang === "zh" ? fig.captionZh : `Figure ${fig.number}. ${fig.captionEn}`;
  return raw.length > 74 ? `${raw.slice(0, 71)}...` : raw;
}

export function renderInteractiveFigureSvg(fig: CatalogFigure, lang: Language): string {
  const num = fig.number;
  const seed = fig.chapter * 31 + fig.line;
  const header = esc(shortCaption(fig, lang));

  let body = "";
  switch (fig.archetype) {
    case "main-sequence":
      body = `
        <rect x="34" y="22" width="252" height="128" rx="8" fill="#071d2c" stroke="#2c6b82"/>
        <polygon points="34,150 34,92 126,150" fill="rgba(255,77,109,0.22)"/>
        <polygon points="286,22 286,80 194,22" fill="rgba(255,179,71,0.22)"/>
        <line x1="34" y1="22" x2="286" y2="150" stroke="#3ef2a5" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="${70 + (seed % 40)}" cy="${128 - (seed % 20)}" r="7" fill="#ff4d6d"/>
        <circle cx="${155 + (seed % 30)}" cy="${85 + (seed % 15)}" r="7" fill="#3ef2a5"/>
        <circle cx="244" cy="48" r="6" fill="#ffb347"/>
        <text x="42" y="143" fill="#ff8fa3" font-size="9">${lang === "zh" ? "痛苦区 Zone of Pain" : "Zone of Pain"}</text>
        <text x="198" y="36" fill="#ffd166" font-size="9">${lang === "zh" ? "无用区 Uselessness" : "Zone of Uselessness"}</text>
        <text x="128" y="72" fill="#3ef2a5" font-size="9">D = |A + I - 1|</text>`;
      break;

    case "dsm-matrix": {
      let cells = "";
      for (let r = 0; r < 5; r += 1) {
        for (let c = 0; c < 5; c += 1) {
          const diag = r === c;
          const cyclic = !diag && ((r + c + seed) % 5 === 0);
          const dep = !diag && r > c && ((r + c) % 2 === 1);
          const fill = diag
            ? "#123449"
            : cyclic
              ? "rgba(255,77,109,0.68)"
              : dep
                ? "rgba(75,227,193,0.48)"
                : "rgba(20,55,78,0.4)";
          cells += `<rect x="${92 + c * 28}" y="${24 + r * 24}" width="24" height="20" rx="3" fill="${fill}" stroke="#24536b"/>`;
          if (cyclic || dep) {
            cells += `<text x="${104 + c * 28}" y="${38 + r * 24}" text-anchor="middle" fill="#e8f6fa" font-size="10">${cyclic ? "×" : "•"}</text>`;
          }
        }
      }
      body = `
        ${cells}
        <text x="26" y="42" fill="#8ed8e8" font-size="9">DSM</text>
        <text x="26" y="60" fill="#ff8fa3" font-size="9">× ${lang === "zh" ? "循环" : "Cycle"}</text>
        <text x="26" y="76" fill="#4be3c1" font-size="9">• ${lang === "zh" ? "良性" : "Clean"}</text>`;
      break;
    }

    case "cycle-graph":
      body = `
        <path d="M 95 54 Q 160 22 225 54" fill="none" stroke="#ff4d6d" stroke-width="2.5"/>
        <path d="M 225 54 Q 245 104 160 132" fill="none" stroke="#ff4d6d" stroke-width="2.5"/>
        <path d="M 160 132 Q 75 104 95 54" fill="none" stroke="#ff4d6d" stroke-width="2.5" stroke-dasharray="5 3"/>
        <circle cx="95" cy="54" r="20" fill="#12384e" stroke="#4be3c1" stroke-width="2"/>
        <circle cx="225" cy="54" r="20" fill="#12384e" stroke="#67b8ff" stroke-width="2"/>
        <circle cx="160" cy="132" r="20" fill="#12384e" stroke="#ffb347" stroke-width="2"/>
        <text x="95" y="58" text-anchor="middle" fill="#e8f6fa" font-size="10">A</text>
        <text x="225" y="58" text-anchor="middle" fill="#e8f6fa" font-size="10">B</text>
        <text x="160" y="136" text-anchor="middle" fill="#e8f6fa" font-size="10">C</text>
        <text x="160" y="88" text-anchor="middle" fill="#ff8fa3" font-size="10" font-weight="700">${lang === "zh" ? "循环依赖环" : "Cyclic Coupling"}</text>`;
      break;

    case "pipeline":
      body = `
        <line x1="28" y1="86" x2="292" y2="86" stroke="#3ef2a5" stroke-width="2.4"/>
        <path d="M 110 86 Q 150 42 195 42 L 240 86" fill="none" stroke="#7ef9ff" stroke-width="1.8"/>
        <path d="M 110 86 Q 150 130 195 130 L 240 86" fill="none" stroke="#7ef9ff" stroke-width="1.8"/>
        <rect x="26" y="72" width="52" height="28" rx="6" fill="#12384e" stroke="#67b8ff"/>
        <rect x="148" y="28" width="66" height="26" rx="6" fill="#103d3c" stroke="#3ef2a5"/>
        <rect x="148" y="73" width="66" height="26" rx="6" fill="#103d3c" stroke="#3ef2a5"/>
        <rect x="148" y="116" width="66" height="26" rx="6" fill="#103d3c" stroke="#ffd166"/>
        <rect x="246" y="72" width="48" height="28" rx="6" fill="#15473e" stroke="#3ef2a5"/>
        <text x="52" y="90" text-anchor="middle" fill="#e8f6fa" font-size="9">Commit</text>
        <text x="181" y="45" text-anchor="middle" fill="#3ef2a5" font-size="8.5">Atomic FF</text>
        <text x="181" y="90" text-anchor="middle" fill="#3ef2a5" font-size="8.5">CDC / API</text>
        <text x="181" y="133" text-anchor="middle" fill="#ffd166" font-size="8.5">Canary FF</text>
        <text x="270" y="90" text-anchor="middle" fill="#e8f6fa" font-size="9">Prod</text>`;
      break;

    case "archunit-layers":
      body = `
        <rect x="52" y="24" width="216" height="28" rx="6" fill="#1c2f59" stroke="#a799ff"/>
        <rect x="52" y="68" width="216" height="28" rx="6" fill="#103d47" stroke="#4be3c1"/>
        <rect x="52" y="112" width="216" height="28" rx="6" fill="#332819" stroke="#e6a145"/>
        <line x1="120" y1="52" x2="120" y2="68" stroke="#3ef2a5" stroke-width="2"/>
        <line x1="120" y1="96" x2="120" y2="112" stroke="#3ef2a5" stroke-width="2"/>
        <path d="M 226 112 Q 254 82 226 52" fill="none" stroke="#ff4d6d" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="160" y="42" text-anchor="middle" fill="#e8f6fa" font-size="10">UI / Presentation Layer</text>
        <text x="160" y="86" text-anchor="middle" fill="#e8f6fa" font-size="10">Domain / Business Layer</text>
        <text x="160" y="130" text-anchor="middle" fill="#e8f6fa" font-size="10">Persistence / Infra Layer</text>
        <text x="276" y="85" fill="#ff4d6d" font-size="10" font-weight="700">✕</text>`;
      break;

    case "spectrum-scale":
      body = `
        <defs><linearGradient id="sp-${num}" x1="0" x2="1"><stop offset="0%" stop-color="#3ef2a5"/><stop offset="50%" stop-color="#ffb347"/><stop offset="100%" stop-color="#ff4d6d"/></linearGradient></defs>
        <rect x="34" y="70" width="252" height="16" rx="8" fill="url(#sp-${num})"/>
        <text x="34" y="58" fill="#3ef2a5" font-size="10" font-weight="700">${lang === "zh" ? "弱耦合 / 宽松契约" : "Weak / Loose (CoN · CDC)"}</text>
        <text x="286" y="58" text-anchor="end" fill="#ff8fa3" font-size="10" font-weight="700">${lang === "zh" ? "强耦合 / 僵化契约" : "Strong / Strict (CoI · Stamp)"}</text>
        <circle cx="72" cy="78" r="6" fill="#061621" stroke="#fff" stroke-width="2"/>
        <circle cx="160" cy="78" r="6" fill="#061621" stroke="#fff" stroke-width="2"/>
        <circle cx="248" cy="78" r="6" fill="#061621" stroke="#fff" stroke-width="2"/>
        <text x="160" y="116" text-anchor="middle" fill="#a8d5e5" font-size="9.5">${lang === "zh" ? "← 重构方向：把强动态同生降级为弱静态同生" : "<- Refactoring Guide: Weaken Connascence"}</text>`;
      break;

    case "expand-contract":
      body = `
        <rect x="20" y="34" width="84" height="92" rx="8" fill="#122d3f" stroke="#e6a145"/>
        <rect x="118" y="34" width="84" height="92" rx="8" fill="#103d3c" stroke="#3ef2a5"/>
        <rect x="216" y="34" width="84" height="92" rx="8" fill="#0f3548" stroke="#7ef9ff"/>
        <text x="62" y="54" text-anchor="middle" fill="#ffd166" font-size="9.5" font-weight="700">1. EXPAND</text>
        <text x="160" y="54" text-anchor="middle" fill="#3ef2a5" font-size="9.5" font-weight="700">2. MIGRATE</text>
        <text x="258" y="54" text-anchor="middle" fill="#7ef9ff" font-size="9.5" font-weight="700">3. CONTRACT</text>
        <circle cx="62" cy="92" r="14" fill="rgba(230,161,69,0.4)" stroke="#e6a145"/>
        <circle cx="146" cy="92" r="12" fill="rgba(230,161,69,0.35)" stroke="#e6a145"/>
        <circle cx="174" cy="92" r="12" fill="rgba(62,242,165,0.4)" stroke="#3ef2a5"/>
        <circle cx="258" cy="92" r="15" fill="rgba(126,249,255,0.4)" stroke="#7ef9ff"/>
        <line x1="104" y1="80" x2="118" y2="80" stroke="#8ed8e8" stroke-width="2"/>
        <line x1="202" y1="80" x2="216" y2="80" stroke="#8ed8e8" stroke-width="2"/>`;
      break;

    case "mesh-sidecar":
      body = `
        <polygon points="88,44 122,64 122,104 88,124 54,104 54,64" fill="rgba(75,227,193,0.2)" stroke="#4be3c1" stroke-width="2"/>
        <polygon points="232,44 266,64 266,104 232,124 198,104 198,64" fill="rgba(103,184,255,0.2)" stroke="#67b8ff" stroke-width="2"/>
        <circle cx="88" cy="84" r="44" fill="none" stroke="#7ef9ff" stroke-width="1.8" stroke-dasharray="5 4"/>
        <circle cx="232" cy="84" r="44" fill="none" stroke="#7ef9ff" stroke-width="1.8" stroke-dasharray="5 4"/>
        <line x1="132" y1="84" x2="188" y2="84" stroke="#3ef2a5" stroke-width="2.6"/>
        <text x="88" y="88" text-anchor="middle" fill="#e8f6fa" font-size="9">Domain Q1</text>
        <text x="232" y="88" text-anchor="middle" fill="#e8f6fa" font-size="9">Domain Q2</text>
        <text x="160" y="72" text-anchor="middle" fill="#7ef9ff" font-size="9">Sidecar / Mesh</text>`;
      break;

    case "quantum-topology":
      body = `
        <ellipse cx="92" cy="84" rx="56" ry="44" fill="rgba(75,227,193,0.12)" stroke="#4be3c1" stroke-dasharray="5 4"/>
        <ellipse cx="228" cy="84" rx="56" ry="44" fill="rgba(103,184,255,0.12)" stroke="#67b8ff" stroke-dasharray="5 4"/>
        <circle cx="92" cy="68" r="16" fill="#14445c" stroke="#4be3c1" stroke-width="2"/>
        <rect x="76" y="96" width="32" height="16" rx="4" fill="#3a2a19" stroke="#e6a145"/>
        <circle cx="228" cy="68" r="16" fill="#14445c" stroke="#67b8ff" stroke-width="2"/>
        <rect x="212" y="96" width="32" height="16" rx="4" fill="#123e4f" stroke="#46e0ff"/>
        <path d="M 110 68 Q 160 44 210 68" fill="none" stroke="#3ef2a5" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="92" y="72" text-anchor="middle" fill="#fff" font-size="9">Q1</text>
        <text x="228" y="72" text-anchor="middle" fill="#fff" font-size="9">Q2</text>
        <text x="160" y="45" text-anchor="middle" fill="#3ef2a5" font-size="8.5">Async Contract</text>`;
      break;

    case "message-flow":
      body = `
        <line x1="66" y1="30" x2="66" y2="142" stroke="#67b8ff" stroke-width="2"/>
        <line x1="160" y1="30" x2="160" y2="142" stroke="#4be3c1" stroke-width="2"/>
        <line x1="254" y1="30" x2="254" y2="142" stroke="#a799ff" stroke-width="2"/>
        <line x1="66" y1="54" x2="160" y2="66" stroke="#3ef2a5" stroke-width="2.2"/>
        <line x1="160" y1="80" x2="254" y2="94" stroke="#7ef9ff" stroke-width="2.2"/>
        <line x1="254" y1="112" x2="66" y2="128" stroke="#ffd166" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="66" y="22" text-anchor="middle" fill="#e8f6fa" font-size="9">Producer</text>
        <text x="160" y="22" text-anchor="middle" fill="#e8f6fa" font-size="9">Broker / Trace</text>
        <text x="254" y="22" text-anchor="middle" fill="#e8f6fa" font-size="9">Consumer</text>
        <text x="160" y="148" text-anchor="middle" fill="#8ed8e8" font-size="8.5">Correlation ID · Async / Sync Flow</text>`;
      break;

    case "conway-teams":
      body = `
        <rect x="28" y="34" width="116" height="96" rx="10" fill="rgba(255,77,109,0.1)" stroke="#ff4d6d" stroke-dasharray="4 3"/>
        <rect x="176" y="34" width="116" height="96" rx="10" fill="rgba(62,242,165,0.12)" stroke="#3ef2a5"/>
        <text x="86" y="52" text-anchor="middle" fill="#ff8fa3" font-size="9" font-weight="700">${lang === "zh" ? "职能孤岛 Silos" : "Functional Silos"}</text>
        <text x="234" y="52" text-anchor="middle" fill="#3ef2a5" font-size="9" font-weight="700">${lang === "zh" ? "逆康威跨职能小队" : "Inverse Conway Squads"}</text>
        <rect x="42" y="62" width="88" height="16" rx="3" fill="#2d4159"/><rect x="42" y="84" width="88" height="16" rx="3" fill="#2d4159"/><rect x="42" y="106" width="88" height="16" rx="3" fill="#2d4159"/>
        <rect x="190" y="64" width="24" height="54" rx="5" fill="#185a5c" stroke="#4be3c1"/>
        <rect x="222" y="64" width="24" height="54" rx="5" fill="#1b4d6e" stroke="#67b8ff"/>
        <rect x="254" y="64" width="24" height="54" rx="5" fill="#3c3468" stroke="#a799ff"/>`;
      break;

    case "metric-curve":
      body = `
        <line x1="40" y1="138" x2="286" y2="138" stroke="#4f8299" stroke-width="1.6"/>
        <line x1="40" y1="26" x2="40" y2="138" stroke="#4f8299" stroke-width="1.6"/>
        <path d="M 44 128 Q 140 122 276 34" fill="none" stroke="#ff8c42" stroke-width="2.4"/>
        <path d="M 44 44 Q 150 112 276 124" fill="none" stroke="#3ef2a5" stroke-width="2.4"/>
        <circle cx="152" cy="92" r="5" fill="#ffd166"/>
        <text x="274" y="48" text-anchor="end" fill="#ff8c42" font-size="9">${lang === "zh" ? "复杂度 / 成本" : "Cost / Overhead"}</text>
        <text x="274" y="116" text-anchor="end" fill="#3ef2a5" font-size="9">${lang === "zh" ? "演化收益" : "Evolvability"}</text>`;
      break;

    case "module-split":
      body = `
        <rect x="30" y="54" width="76" height="56" rx="8" fill="#2c3347" stroke="#d98a6c" stroke-width="2"/>
        <text x="68" y="86" text-anchor="middle" fill="#e8f6fa" font-size="9.5">Shared Core</text>
        <line x1="112" y1="82" x2="148" y2="82" stroke="#3ef2a5" stroke-width="2.5"/>
        <rect x="156" y="28" width="128" height="28" rx="6" fill="#103d47" stroke="#4be3c1"/>
        <rect x="156" y="68" width="128" height="28" rx="6" fill="#153959" stroke="#67b8ff"/>
        <rect x="156" y="108" width="128" height="28" rx="6" fill="#292e54" stroke="#a799ff"/>
        <text x="220" y="46" text-anchor="middle" fill="#e8f6fa" font-size="9">Module A · Decoupled</text>
        <text x="220" y="86" text-anchor="middle" fill="#e8f6fa" font-size="9">Module B · Cohesive</text>
        <text x="220" y="126" text-anchor="middle" fill="#e8f6fa" font-size="9">ACL / Isolated Lib</text>`;
      break;

    case "sentinel-shield":
      body = `
        <polygon points="160,24 226,48 214,116 160,144 106,116 94,48" fill="rgba(62,242,165,0.16)" stroke="#3ef2a5" stroke-width="2.4"/>
        <circle cx="160" cy="84" r="24" fill="rgba(126,249,255,0.22)" stroke="#7ef9ff" stroke-width="1.8"/>
        <text x="160" y="82" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">FITNESS</text>
        <text x="160" y="95" text-anchor="middle" fill="#3ef2a5" font-size="8.5">GUARDRAIL</text>`;
      break;

    default:
      body = `
        <polygon points="160,24 230,60 218,128 102,128 90,60" fill="rgba(75,227,193,0.14)" stroke="#4be3c1" stroke-width="2"/>
        <circle cx="160" cy="84" r="22" fill="#12384e" stroke="#ffd166" stroke-width="2"/>
        <text x="160" y="88" text-anchor="middle" fill="#fff" font-size="9.5">Domain</text>
        <text x="160" y="20" text-anchor="middle" fill="#7ef9ff" font-size="8.5">Security</text>
        <text x="256" y="64" text-anchor="middle" fill="#4be3c1" font-size="8.5">Perf</text>
        <text x="234" y="142" text-anchor="middle" fill="#ffd166" font-size="8.5">Data</text>
        <text x="86" y="142" text-anchor="middle" fill="#a799ff" font-size="8.5">Scale</text>
        <text x="64" y="64" text-anchor="middle" fill="#3ef2a5" font-size="8.5">Evo</text>`;
      break;
  }

  return `
    <svg viewBox="0 0 320 176" class="evo-figure-svg" role="img" aria-label="${header}">
      <rect x="0" y="0" width="320" height="176" rx="10" fill="#061621"/>
      ${body}
      <rect x="0" y="152" width="320" height="24" fill="rgba(6,22,33,0.88)"/>
      <text x="10" y="168" fill="#bfe9f5" font-size="9.5" font-weight="600">${header}</text>
    </svg>`;
}
