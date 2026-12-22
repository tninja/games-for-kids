// Original redrawn interactive vector diagrams for all 140 figures across the 3 AI Agents books.
// Copyright-safe: generates live Sci-Fi Orbital telemetry schematics by archetype & bilingual caption.

import type { CatalogFigure, Lang } from "../types";
import { escapeHtml } from "./dom";

function wrapSvg(title: string, badge: string, body: string): string {
  return `<svg viewBox="0 0 420 185" width="100%" height="185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(title)}">
  <defs>
    <linearGradient id="ac-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#071224"/>
      <stop offset="100%" stop-color="#0d1e38"/>
    </linearGradient>
    <marker id="ac-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#38e8ff"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="420" height="185" rx="10" fill="url(#ac-bg)" stroke="#1e3c63"/>
  <rect x="10" y="8" width="112" height="18" rx="9" fill="rgba(56,232,255,0.14)" stroke="rgba(56,232,255,0.45)"/>
  <text x="66" y="20" text-anchor="middle" fill="#7be8ff" font-size="9.5" font-weight="700" font-family="ui-monospace,monospace">${escapeHtml(badge)}</text>
  <text x="130" y="21" fill="#dbeeff" font-size="10.5" font-weight="600" font-family="system-ui,sans-serif">${escapeHtml(title.slice(0, 44))}</text>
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
        <circle cx="95" cy="108" r="34" fill="#10294a" stroke="#38e8ff" stroke-width="2"/>
        <text x="95" y="111" text-anchor="middle" fill="#e6f6ff" font-size="11" font-weight="700">${lang === "zh" ? "开发者" : "Developer"}</text>
        <circle cx="325" cy="108" r="34" fill="#10294a" stroke="#34f5a8" stroke-width="2"/>
        <text x="325" y="111" text-anchor="middle" fill="#e6f6ff" font-size="11" font-weight="700">${lang === "zh" ? "LLM 管道" : "LLM Pipeline"}</text>
        <circle cx="210" cy="148" r="28" fill="#1b2648" stroke="#8f7bff" stroke-width="2"/>
        <text x="210" y="152" text-anchor="middle" fill="#e6f6ff" font-size="10.5" font-weight="700">${lang === "zh" ? "真实数据" : "Data"}</text>
        <line x1="130" y1="98" x2="290" y2="98" stroke="#ffb84d" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#ac-arrow)"/>
        <text x="210" y="90" text-anchor="middle" fill="#ffd166" font-size="9.5">${lang === "zh" ? "规范鸿沟 Specification" : "Gulf of Specification"}</text>
        <line x1="122" y1="128" x2="182" y2="142" stroke="#38e8ff" stroke-width="2"/>
        <text x="128" y="158" text-anchor="middle" fill="#7be8ff" font-size="9">${lang === "zh" ? "理解鸿沟" : "Comprehension"}</text>
        <line x1="238" y1="142" x2="298" y2="128" stroke="#34f5a8" stroke-width="2"/>
        <text x="292" y="158" text-anchor="middle" fill="#74f7c3" font-size="9">${lang === "zh" ? "泛化鸿沟" : "Generalization"}</text>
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
                  let fill = "#153659";
                  let val = "0.06";
                  if (hot) {
                    fill = "#ff4668";
                    val = "0.62";
                  } else if (r === c) {
                    fill = "#ffb84d";
                    val = "0.28";
                  }
                  return `<rect x="${c * 58}" y="${r * 30}" width="54" height="26" rx="4" fill="${fill}" fill-opacity="0.72" stroke="#24486f"/>
                  <text x="${c * 58 + 27}" y="${r * 30 + 16}" text-anchor="middle" fill="#ffffff" font-size="10" font-family="ui-monospace,monospace">${val}</text>`;
                })
                .join(""),
            )
            .join("")}
        </g>
        <text x="210" y="175" text-anchor="middle" fill="#9bc2e6" font-size="9.5">${lang === "zh" ? "Select → Arguments → Execution → Output 转移失败热力图" : "Select → Arguments → Execution → Output Failure Heatmap"}</text>
        `,
      );

    case "judge-calibration":
      return wrapSvg(
        caption,
        bookTag,
        `
        <rect x="28" y="48" width="110" height="52" rx="8" fill="#132b4d" stroke="#8f7bff" stroke-width="1.8"/>
        <text x="83" y="70" text-anchor="middle" fill="#d8ceff" font-size="10" font-weight="700">LLM-as-Judge</text>
        <text x="83" y="87" text-anchor="middle" fill="#9bc2e6" font-size="9">TPR=0.92 · TNR=0.90</text>
        <line x1="138" y1="74" x2="176" y2="74" stroke="#38e8ff" stroke-width="2" marker-end="url(#ac-arrow)"/>
        <rect x="178" y="48" width="212" height="52" rx="8" fill="#0f2d42" stroke="#34f5a8" stroke-width="1.8"/>
        <text x="284" y="69" text-anchor="middle" fill="#7cf5c4" font-size="10" font-weight="700">θ̂ = (p_obs + TNR - 1) / (TPR + TNR - 1)</text>
        <text x="284" y="87" text-anchor="middle" fill="#dbeeff" font-size="9.5">${lang === "zh" ? "Rogan-Gladen 校正 + Bootstrap 95% 区间" : "Rogan-Gladen Correction + Bootstrap 95% CI"}</text>
        <rect x="44" y="122" width="332" height="16" rx="8" fill="#11243f" stroke="#264b75"/>
        <rect x="190" y="122" width="110" height="16" rx="8" fill="#34f5a8" fill-opacity="0.45"/>
        <line x1="245" y1="115" x2="245" y2="145" stroke="#ffffff" stroke-width="2.2"/>
        <text x="245" y="162" text-anchor="middle" fill="#9be8ff" font-size="9.5">95% Bootstrap CI [0.71, 0.85]</text>
        `,
      );

    case "rag-retrieval":
      return wrapSvg(
        caption,
        bookTag,
        `
        <rect x="22" y="55" width="84" height="44" rx="7" fill="#10294a" stroke="#2dd4bf" stroke-width="1.6"/>
        <text x="64" y="74" text-anchor="middle" fill="#e6f6ff" font-size="9.5" font-weight="700">Chunking</text>
        <text x="64" y="89" text-anchor="middle" fill="#7ee8da" font-size="8.5">420 tok / 20%</text>
        <line x1="106" y1="77" x2="142" y2="77" stroke="#38e8ff" stroke-width="1.8" marker-end="url(#ac-arrow)"/>
        <rect x="144" y="55" width="116" height="44" rx="7" fill="#10294a" stroke="#38e8ff" stroke-width="1.6"/>
        <text x="202" y="74" text-anchor="middle" fill="#e6f6ff" font-size="9.5" font-weight="700">Hybrid BM25+Vec</text>
        <text x="202" y="89" text-anchor="middle" fill="#9be8ff" font-size="8.5">Precision / Recall@k</text>
        <line x1="260" y1="77" x2="294" y2="77" stroke="#38e8ff" stroke-width="1.8" marker-end="url(#ac-arrow)"/>
        <rect x="296" y="55" width="100" height="44" rx="7" fill="#0f2f40" stroke="#34f5a8" stroke-width="1.6"/>
        <text x="346" y="74" text-anchor="middle" fill="#7cf5c4" font-size="9.5" font-weight="700">MRR &amp; NDCG@k</text>
        <text x="346" y="89" text-anchor="middle" fill="#dbeeff" font-size="8.5">Rank Discount</text>
        <path d="M 38 152 Q 140 112 240 124 T 386 146" fill="none" stroke="#ffd166" stroke-width="2.2"/>
        <text x="210" y="168" text-anchor="middle" fill="#ffd166" font-size="9">${lang === "zh" ? "1 / log2(rank + 1) 排序折损曲线与忠实度评估" : "1 / log2(rank + 1) DCG Discount Curve & Faithfulness"}</text>
        `,
      );

    case "cost-cascade":
      return wrapSvg(
        caption,
        bookTag,
        `
        <rect x="24" y="56" width="96" height="44" rx="7" fill="#102b48" stroke="#34f5a8" stroke-width="1.8"/>
        <text x="72" y="74" text-anchor="middle" fill="#7cf5c4" font-size="9.5" font-weight="700">KV-Cache + Small</text>
        <text x="72" y="89" text-anchor="middle" fill="#dbeeff" font-size="8.5">80% Fast Path</text>
        <line x1="120" y1="78" x2="162" y2="78" stroke="#38e8ff" stroke-width="2" marker-end="url(#ac-arrow)"/>
        <polygon points="210,48 258,78 210,108 162,78" fill="#1b2648" stroke="#ffd166" stroke-width="1.8"/>
        <text x="210" y="81" text-anchor="middle" fill="#ffd166" font-size="9" font-weight="700">Logprob ≥ τ</text>
        <line x1="258" y1="78" x2="302" y2="78" stroke="#ff7a59" stroke-width="2" marker-end="url(#ac-arrow)"/>
        <rect x="304" y="56" width="92" height="44" rx="7" fill="#2c1d3d" stroke="#8f7bff" stroke-width="1.8"/>
        <text x="350" y="74" text-anchor="middle" fill="#d8ceff" font-size="9.5" font-weight="700">Frontier LLM</text>
        <text x="350" y="89" text-anchor="middle" fill="#dbeeff" font-size="8.5">20% Hard Path</text>
        <text x="210" y="152" text-anchor="middle" fill="#9bc2e6" font-size="9.5">${lang === "zh" ? "离线置信度校准级联 + 严格语义缓存阈值 τ 防错答" : "Offline-Calibrated Model Cascade + Safe Semantic Cache τ"}</text>
        `,
      );

    case "security-defense":
      return wrapSvg(
        caption,
        bookTag,
        `
        <rect x="24" y="52" width="88" height="74" rx="8" fill="#2c1425" stroke="#ff4668" stroke-width="1.8"/>
        <text x="68" y="82" text-anchor="middle" fill="#ff8aa0" font-size="9.5" font-weight="700">${lang === "zh" ? "不可信输入" : "Untrusted Input"}</text>
        <text x="68" y="99" text-anchor="middle" fill="#ffb8c6" font-size="8.5">Injection / Path</text>
        <line x1="112" y1="89" x2="148" y2="89" stroke="#ff4668" stroke-width="2" marker-end="url(#ac-arrow)"/>
        <rect x="150" y="44" width="114" height="90" rx="10" fill="#102d38" stroke="#34f5a8" stroke-width="2"/>
        <text x="207" y="74" text-anchor="middle" fill="#7cf5c4" font-size="10" font-weight="700">OWASP COMPASS</text>
        <text x="207" y="93" text-anchor="middle" fill="#dbeeff" font-size="8.8">Weighted Scanner</text>
        <text x="207" y="110" text-anchor="middle" fill="#9be8ff" font-size="8.8">Zero-Trust UI</text>
        <line x1="264" y1="89" x2="298" y2="89" stroke="#34f5a8" stroke-width="2" marker-end="url(#ac-arrow)"/>
        <rect x="300" y="52" width="96" height="74" rx="8" fill="#10294a" stroke="#38e8ff" stroke-width="1.8"/>
        <text x="348" y="82" text-anchor="middle" fill="#7be8ff" font-size="9.5" font-weight="700">Docker / Cloud</text>
        <text x="348" y="99" text-anchor="middle" fill="#dbeeff" font-size="8.5">Isolated Sandbox</text>
        <text x="210" y="164" text-anchor="middle" fill="#7cf5c4" font-size="9.5">${lang === "zh" ? "系统提示不是防线：隔离沙盒 + 多层权重扫描防御" : "System Prompts ≠ Containment: Layered Scanner + Isolation"}</text>
        `,
      );

    case "memory-graph":
      return wrapSvg(
        caption,
        bookTag,
        `
        <rect x="26" y="46" width="108" height="36" rx="7" fill="#10294a" stroke="#38e8ff"/>
        <text x="80" y="68" text-anchor="middle" fill="#e6f6ff" font-size="9.5">Episodic / 情景</text>
        <rect x="156" y="46" width="108" height="36" rx="7" fill="#10294a" stroke="#8f7bff"/>
        <text x="210" y="68" text-anchor="middle" fill="#e6f6ff" font-size="9.5">Semantic / 语义</text>
        <rect x="286" y="46" width="108" height="36" rx="7" fill="#10294a" stroke="#2dd4bf"/>
        <text x="340" y="68" text-anchor="middle" fill="#e6f6ff" font-size="9.5">Procedural / 程序</text>
        <rect x="74" y="110" width="272" height="44" rx="9" fill="#0f2d3e" stroke="#34f5a8" stroke-width="1.8"/>
        <text x="210" y="129" text-anchor="middle" fill="#7cf5c4" font-size="10" font-weight="700">User-ID Scope · Encrypt · Dedup · Verify</text>
        <text x="210" y="145" text-anchor="middle" fill="#dbeeff" font-size="9">${lang === "zh" ? "阻断记忆幽灵、ID 碰撞与多代理子图投毒蔓延" : "Blocks Memory Ghosts, ID Collisions & Subgraph Poisoning"}</text>
        `,
      );

    case "are-governance":
    case "chaos-twin":
    case "decision-graph":
      return wrapSvg(
        caption,
        bookTag,
        `
        <rect x="24" y="40" width="372" height="24" rx="6" fill="#2b2412" stroke="#ffd166"/>
        <text x="210" y="56" text-anchor="middle" fill="#ffd166" font-size="9.5" font-weight="700">Governance Plane · Authority Tiers · Emergency Shunt · Veto</text>
        <rect x="24" y="74" width="178" height="30" rx="6" fill="#10294a" stroke="#38e8ff"/>
        <text x="113" y="93" text-anchor="middle" fill="#e6f6ff" font-size="9.5">Reasoning Plane &amp; Decision Graph</text>
        <rect x="218" y="74" width="178" height="30" rx="6" fill="#0f2f40" stroke="#34f5a8"/>
        <text x="307" y="93" text-anchor="middle" fill="#7cf5c4" font-size="9.5">Execution Plane · 9 ARE Agents</text>
        <rect x="24" y="114" width="372" height="28" rx="6" fill="#1a1f3f" stroke="#8f7bff"/>
        <text x="210" y="132" text-anchor="middle" fill="#d8ceff" font-size="9.5">Signal Plane · Semantic Telemetry · Digital Twin &amp; Bounded ACE Chaos</text>
        <text x="210" y="164" text-anchor="middle" fill="#9bc2e6" font-size="9">${lang === "zh" ? "Detect → Reason → Act → Learn 四平面闭环与人类控制回路" : "Detect → Reason → Act → Learn Four-Plane Human Control Circuit"}</text>
        `,
      );

    default:
      return wrapSvg(
        caption,
        bookTag,
        `
        <circle cx="80" cy="96" r="28" fill="#10294a" stroke="#38e8ff" stroke-width="2"/>
        <text x="80" y="100" text-anchor="middle" fill="#e6f6ff" font-size="10" font-weight="700">State / Plan</text>
        <line x1="108" y1="96" x2="174" y2="96" stroke="#38e8ff" stroke-width="2" marker-end="url(#ac-arrow)"/>
        <circle cx="210" cy="96" r="32" fill="#132c4e" stroke="#34f5a8" stroke-width="2"/>
        <text x="210" y="94" text-anchor="middle" fill="#7cf5c4" font-size="10" font-weight="700">Act / MCP</text>
        <text x="210" y="108" text-anchor="middle" fill="#dbeeff" font-size="8.5">Contract</text>
        <line x1="242" y1="96" x2="308" y2="96" stroke="#38e8ff" stroke-width="2" marker-end="url(#ac-arrow)"/>
        <circle cx="340" cy="96" r="28" fill="#1b2648" stroke="#8f7bff" stroke-width="2"/>
        <text x="340" y="100" text-anchor="middle" fill="#d8ceff" font-size="10" font-weight="700">Observe</text>
        <path d="M 340 124 Q 210 166 80 124" fill="none" stroke="#ffd166" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#ac-arrow)"/>
        <text x="210" y="168" text-anchor="middle" fill="#ffd166" font-size="9">${lang === "zh" ? "受控状态闭环与持续评估反馈" : "Bounded Agentic Loop & Continuous Eval Feedback"}</text>
        `,
      );
  }
}
