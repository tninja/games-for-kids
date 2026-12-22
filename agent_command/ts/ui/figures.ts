// Original redrawn daylight architectural vector diagrams for all 140 figures across the 3 AI Agents books.
// Copyright-safe warm parchment & ink aesthetic matching AgentOps Diorama V2.

import type { CatalogFigure, Lang } from "../types";
import { escapeHtml } from "./dom";

function wrapSvg(title: string, badge: string, body: string): string {
  return `<svg viewBox="0 0 420 185" width="100%" height="185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(title)}">
  <defs>
    <marker id="dl-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="420" height="185" rx="12" fill="#fffdf8" stroke="#dfd3be" stroke-width="1.5"/>
  <rect x="10" y="8" width="108" height="18" rx="9" fill="#e0edff" stroke="#93c5fd"/>
  <text x="64" y="20" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="800" font-family="ui-monospace,monospace">${escapeHtml(badge)}</text>
  <text x="126" y="20.5" fill="#1f2937" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">${escapeHtml(title.slice(0, 44))}</text>
  ${body}
</svg>`;
}

export function renderInteractiveFigureSvg(fig: CatalogFigure, lang: Lang): string {
  const caption = lang === "zh" ? fig.captionZh : fig.captionEn;
  const bookTag = `${fig.bookId.toUpperCase()} · Fig ${fig.number}`;

  switch (fig.archetype) {
    case "three-gulfs":
      return wrapSvg(
        caption,
        bookTag,
        `
        <circle cx="95" cy="108" r="33" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
        <text x="95" y="112" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">${lang === "zh" ? "开发者" : "Developer"}</text>
        <circle cx="325" cy="108" r="33" fill="#ecfdf5" stroke="#169873" stroke-width="2"/>
        <text x="325" y="112" text-anchor="middle" fill="#065f46" font-size="11" font-weight="800">${lang === "zh" ? "LLM 管道" : "LLM Pipeline"}</text>
        <circle cx="210" cy="148" r="27" fill="#f5f3ff" stroke="#7c4dff" stroke-width="2"/>
        <text x="210" y="152" text-anchor="middle" fill="#4c1d95" font-size="10.5" font-weight="800">${lang === "zh" ? "真实数据" : "Data"}</text>
        <line x1="130" y1="98" x2="290" y2="98" stroke="#d98218" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#dl-arrow)"/>
        <text x="210" y="90" text-anchor="middle" fill="#b45309" font-size="9.5" font-weight="700">${lang === "zh" ? "规范鸿沟 Specification" : "Gulf of Specification"}</text>
        <line x1="122" y1="128" x2="182" y2="142" stroke="#2563eb" stroke-width="2"/>
        <text x="128" y="160" text-anchor="middle" fill="#1d4ed8" font-size="9" font-weight="700">${lang === "zh" ? "理解鸿沟" : "Comprehension"}</text>
        <line x1="238" y1="142" x2="298" y2="128" stroke="#169873" stroke-width="2"/>
        <text x="292" y="160" text-anchor="middle" fill="#0f766e" font-size="9" font-weight="700">${lang === "zh" ? "泛化鸿沟" : "Generalization"}</text>
        `,
      );

    case "transition-heatmap":
      return wrapSvg(
        caption,
        bookTag,
        `
        <g transform="translate(88,42)">
          ${[0, 1, 2, 3]
            .map((r) =>
              [0, 1, 2, 3]
                .map((c) => {
                  const hot = (r === 1 && c === 2) || (r === 1 && c === 1);
                  let fill = "#d1fae5";
                  let ink = "#065f46";
                  let val = "0.06";
                  if (hot) {
                    fill = "#e25544";
                    ink = "#ffffff";
                    val = "0.62";
                  } else if (r === c) {
                    fill = "#f59e0b";
                    ink = "#ffffff";
                    val = "0.28";
                  }
                  return `<rect x="${c * 58}" y="${r * 30}" width="54" height="26" rx="5" fill="${fill}" stroke="#dfd3be"/>
                  <text x="${c * 58 + 27}" y="${r * 30 + 16}" text-anchor="middle" fill="${ink}" font-size="10" font-weight="700" font-family="ui-monospace,monospace">${val}</text>`;
                })
                .join(""),
            )
            .join("")}
        </g>
        <text x="210" y="175" text-anchor="middle" fill="#475569" font-size="9.5" font-weight="700">${lang === "zh" ? "Select → Arguments → Execution → Output 转移失败热力图" : "Select → Arguments → Execution → Output Heatmap"}</text>
        `,
      );

    case "judge-calibration":
      return wrapSvg(
        caption,
        bookTag,
        `
        <rect x="26" y="48" width="112" height="52" rx="8" fill="#f5f3ff" stroke="#7c4dff" stroke-width="1.8"/>
        <text x="82" y="70" text-anchor="middle" fill="#4c1d95" font-size="10" font-weight="800">LLM-as-Judge</text>
        <text x="82" y="87" text-anchor="middle" fill="#64748b" font-size="9">TPR=0.92 · TNR=0.91</text>
        <line x1="138" y1="74" x2="174" y2="74" stroke="#2563eb" stroke-width="2" marker-end="url(#dl-arrow)"/>
        <rect x="176" y="48" width="216" height="52" rx="8" fill="#ecfdf5" stroke="#169873" stroke-width="1.8"/>
        <text x="284" y="69" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">θ̂ = (p_obs + TNR - 1) / (TPR + TNR - 1)</text>
        <text x="284" y="87" text-anchor="middle" fill="#0f766e" font-size="9.5">${lang === "zh" ? "Rogan-Gladen 校正 + Bootstrap 95% 区间" : "Rogan-Gladen Correction + Bootstrap 95% CI"}</text>
        <rect x="44" y="122" width="332" height="16" rx="8" fill="#ede5d5" stroke="#d5c6ac"/>
        <rect x="190" y="122" width="110" height="16" rx="8" fill="rgba(22,152,115,0.38)"/>
        <line x1="245" y1="115" x2="245" y2="145" stroke="#065f46" stroke-width="2.4"/>
        <text x="245" y="162" text-anchor="middle" fill="#0f766e" font-size="9.5" font-weight="700">95% Bootstrap CI [0.71, 0.85]</text>
        `,
      );

    case "rag-retrieval":
      return wrapSvg(
        caption,
        bookTag,
        `
        <rect x="22" y="55" width="86" height="44" rx="8" fill="#fef3c7" stroke="#d98218" stroke-width="1.6"/>
        <text x="65" y="74" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="800">Chunking</text>
        <text x="65" y="89" text-anchor="middle" fill="#b45309" font-size="8.5">420 tok / 20%</text>
        <line x1="108" y1="77" x2="142" y2="77" stroke="#2563eb" stroke-width="1.8" marker-end="url(#dl-arrow)"/>
        <rect x="144" y="55" width="116" height="44" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
        <text x="202" y="74" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="800">Hybrid BM25+Vec</text>
        <text x="202" y="89" text-anchor="middle" fill="#3b82f6" font-size="8.5">Precision / Recall@k</text>
        <line x1="260" y1="77" x2="294" y2="77" stroke="#2563eb" stroke-width="1.8" marker-end="url(#dl-arrow)"/>
        <rect x="296" y="55" width="100" height="44" rx="8" fill="#ecfdf5" stroke="#169873" stroke-width="1.6"/>
        <text x="346" y="74" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="800">MRR &amp; NDCG@k</text>
        <text x="346" y="89" text-anchor="middle" fill="#0f766e" font-size="8.5">Rank Discount</text>
        <path d="M 38 152 Q 140 112 240 124 T 386 146" fill="none" stroke="#d98218" stroke-width="2.4"/>
        <text x="210" y="168" text-anchor="middle" fill="#92400e" font-size="9" font-weight="700">${lang === "zh" ? "1 / log2(rank + 1) 排序折损曲线与忠实度评估" : "1 / log2(rank + 1) DCG Discount & Faithfulness"}</text>
        `,
      );

    case "cost-cascade":
      return wrapSvg(
        caption,
        bookTag,
        `
        <rect x="24" y="56" width="96" height="44" rx="8" fill="#ecfdf5" stroke="#169873" stroke-width="1.8"/>
        <text x="72" y="74" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="800">KV-Cache + Small</text>
        <text x="72" y="89" text-anchor="middle" fill="#0f766e" font-size="8.5">80% Fast Path</text>
        <line x1="120" y1="78" x2="160" y2="78" stroke="#2563eb" stroke-width="2" marker-end="url(#dl-arrow)"/>
        <polygon points="210,48 258,78 210,108 162,78" fill="#fef3c7" stroke="#d98218" stroke-width="1.8"/>
        <text x="210" y="81" text-anchor="middle" fill="#92400e" font-size="9" font-weight="800">Logprob ≥ τ</text>
        <line x1="258" y1="78" x2="302" y2="78" stroke="#e25544" stroke-width="2" marker-end="url(#dl-arrow)"/>
        <rect x="304" y="56" width="92" height="44" rx="8" fill="#f5f3ff" stroke="#7c4dff" stroke-width="1.8"/>
        <text x="350" y="74" text-anchor="middle" fill="#4c1d95" font-size="9.5" font-weight="800">Frontier LLM</text>
        <text x="350" y="89" text-anchor="middle" fill="#6d28d9" font-size="8.5">20% Hard Path</text>
        <text x="210" y="152" text-anchor="middle" fill="#475569" font-size="9.5" font-weight="700">${lang === "zh" ? "离线置信度校准级联 + 严格语义缓存阈值 τ 防错答" : "Offline-Calibrated Model Cascade + Safe Semantic Cache τ"}</text>
        `,
      );

    case "security-defense":
      return wrapSvg(
        caption,
        bookTag,
        `
        <rect x="24" y="52" width="88" height="74" rx="8" fill="#fee2e2" stroke="#e25544" stroke-width="1.8"/>
        <text x="68" y="82" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="800">${lang === "zh" ? "不可信输入" : "Untrusted Input"}</text>
        <text x="68" y="99" text-anchor="middle" fill="#b91c1c" font-size="8.5">Injection / Path</text>
        <line x1="112" y1="89" x2="148" y2="89" stroke="#e25544" stroke-width="2" marker-end="url(#dl-arrow)"/>
        <rect x="150" y="44" width="114" height="90" rx="10" fill="#ecfdf5" stroke="#169873" stroke-width="2"/>
        <text x="207" y="74" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">OWASP COMPASS</text>
        <text x="207" y="93" text-anchor="middle" fill="#0f766e" font-size="8.8">Weighted Scanner</text>
        <text x="207" y="110" text-anchor="middle" fill="#047857" font-size="8.8">Zero-Trust UI</text>
        <line x1="264" y1="89" x2="298" y2="89" stroke="#169873" stroke-width="2" marker-end="url(#dl-arrow)"/>
        <rect x="300" y="52" width="96" height="74" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
        <text x="348" y="82" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="800">Docker / Cloud</text>
        <text x="348" y="99" text-anchor="middle" fill="#2563eb" font-size="8.5">Isolated Sandbox</text>
        <text x="210" y="164" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="700">${lang === "zh" ? "系统提示不是防线：隔离沙盒 + 多层权重扫描防御" : "System Prompts ≠ Containment: Layered Scanner + Isolation"}</text>
        `,
      );

    case "memory-graph":
      return wrapSvg(
        caption,
        bookTag,
        `
        <rect x="26" y="46" width="108" height="36" rx="8" fill="#eff6ff" stroke="#2563eb"/>
        <text x="80" y="68" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="700">Episodic / 情景</text>
        <rect x="156" y="46" width="108" height="36" rx="8" fill="#f5f3ff" stroke="#7c4dff"/>
        <text x="210" y="68" text-anchor="middle" fill="#4c1d95" font-size="9.5" font-weight="700">Semantic / 语义</text>
        <rect x="286" y="46" width="108" height="36" rx="8" fill="#fef3c7" stroke="#d98218"/>
        <text x="340" y="68" text-anchor="middle" fill="#92400e" font-size="9.5" font-weight="700">Procedural / 程序</text>
        <rect x="74" y="110" width="272" height="44" rx="9" fill="#ecfdf5" stroke="#169873" stroke-width="1.8"/>
        <text x="210" y="129" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">User-ID Scope · Encrypt · Dedup · Verify</text>
        <text x="210" y="145" text-anchor="middle" fill="#0f766e" font-size="9">${lang === "zh" ? "阻断记忆幽灵、ID 碰撞与多代理子图投毒蔓延" : "Blocks Memory Ghosts, ID Collisions & Subgraph Poisoning"}</text>
        `,
      );

    case "are-governance":
    case "chaos-twin":
    case "decision-graph":
      return wrapSvg(
        caption,
        bookTag,
        `
        <rect x="24" y="40" width="372" height="24" rx="6" fill="#fee2e2" stroke="#e25544"/>
        <text x="210" y="56" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="800">Governance Plane · Authority Tiers · Emergency Shunt · Veto</text>
        <rect x="24" y="74" width="178" height="30" rx="6" fill="#eff6ff" stroke="#2563eb"/>
        <text x="113" y="93" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="700">Reasoning &amp; Decision Graph</text>
        <rect x="218" y="74" width="178" height="30" rx="6" fill="#ecfdf5" stroke="#169873"/>
        <text x="307" y="93" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="700">Execution · 9 ARE Agents</text>
        <rect x="24" y="114" width="372" height="28" rx="6" fill="#f5f3ff" stroke="#7c4dff"/>
        <text x="210" y="132" text-anchor="middle" fill="#4c1d95" font-size="9.5" font-weight="700">Signal Plane · Semantic Telemetry · Digital Twin &amp; Bounded ACE</text>
        <text x="210" y="164" text-anchor="middle" fill="#475569" font-size="9" font-weight="700">${lang === "zh" ? "Detect → Reason → Act → Learn 四平面闭环与人类控制回路" : "Detect → Reason → Act → Learn Four-Plane Human Control Circuit"}</text>
        `,
      );

    default:
      return wrapSvg(
        caption,
        bookTag,
        `
        <circle cx="80" cy="96" r="28" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
        <text x="80" y="100" text-anchor="middle" fill="#1e3a8a" font-size="10" font-weight="800">State / Plan</text>
        <line x1="108" y1="96" x2="174" y2="96" stroke="#2563eb" stroke-width="2" marker-end="url(#dl-arrow)"/>
        <circle cx="210" cy="96" r="32" fill="#ecfdf5" stroke="#169873" stroke-width="2"/>
        <text x="210" y="94" text-anchor="middle" fill="#065f46" font-size="10" font-weight="800">Act / MCP</text>
        <text x="210" y="108" text-anchor="middle" fill="#0f766e" font-size="8.5">Contract</text>
        <line x1="242" y1="96" x2="308" y2="96" stroke="#2563eb" stroke-width="2" marker-end="url(#dl-arrow)"/>
        <circle cx="340" cy="96" r="28" fill="#f5f3ff" stroke="#7c4dff" stroke-width="2"/>
        <text x="340" y="100" text-anchor="middle" fill="#4c1d95" font-size="10" font-weight="800">Observe</text>
        <path d="M 340 124 Q 210 166 80 124" fill="none" stroke="#d98218" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#dl-arrow)"/>
        <text x="210" y="168" text-anchor="middle" fill="#92400e" font-size="9" font-weight="700">${lang === "zh" ? "受控状态闭环与持续评估反馈" : "Bounded Agentic Loop & Continuous Eval Feedback"}</text>
        `,
      );
  }
}
