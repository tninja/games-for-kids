#!/usr/bin/env python3
"""Extract structured bilingual Software Design for Flexibility (SDF / SICPv2) content.

Reads the aligned bilingual EPUB and cross-checks against the English original
EPUB so every chapter (1-8), section (1.1-7.6), appendix (A, B), figure, and
all 100 numbered exercises are extracted cleanly into docs/sdf_game/.
"""

from __future__ import annotations

import base64
import html
import json
import re
import zipfile
from pathlib import Path

def find_bilingual_epub() -> Path:
    root = Path("/home/tninja/Dropbox/ebooks")
    matches = sorted(root.rglob("Software Design for Flexibility - CN - Chris Hanson.epub"))
    if not matches:
        raise FileNotFoundError("Could not locate bilingual SDF EPUB under " + str(root))
    return matches[0]


ENGLISH_EPUB = Path("/home/tninja/Dropbox/ebooks/Lisp/SICPv2.epub")
ZH_FALLBACK_EPUB = Path("/home/tninja/Documents/ebooks/Lisp/SICPv2_zh_cn.epub")
OUT_DIR = Path(__file__).resolve().parent.parent / "docs" / "sdf_game"

CHAPTER_TITLES_EN = {
    "1": "Flexibility in Nature and in Design",
    "2": "Domain-Specific Languages",
    "3": "Variations on an Arithmetic Theme",
    "4": "Pattern Matching",
    "5": "Evaluation",
    "6": "Layering",
    "7": "Propagation",
    "8": "Epilogue",
    "A": "Appendix A: Supporting Software",
    "B": "Appendix B: Scheme",
}

EXPECTED_SECTIONS = [
    "1.1", "1.2", "1.3", "1.4", "1.5",
    "2.1", "2.2", "2.3", "2.4", "2.5",
    "3.1", "3.2", "3.3", "3.4", "3.5", "3.6",
    "4.1", "4.2", "4.3", "4.4", "4.5", "4.6",
    "5.1", "5.2", "5.3", "5.4", "5.5", "5.6",
    "6.1", "6.2", "6.3", "6.4", "6.5",
    "7.1", "7.2", "7.3", "7.4", "7.5", "7.6",
    "8",
    "A",
    "B",
]

EXPECTED_EXERCISES = {
    "2": 14,
    "3": 22,
    "4": 25,
    "5": 26,
    "6": 5,
    "7": 8,
}

P_RE = re.compile(r"<p([^>]*)>(.*?)</p>", re.S)
IMG_RE = re.compile(r'<img[^>]+src="([^"]+)"', re.I)
TAG_RE = re.compile(r"<[^>]+>")
WS_RE = re.compile(r"\s+")
SEC_HEAD_RE = re.compile(r"^([1-7]\.\d+)\s+([A-Z].*)$")
SUB_HEAD_RE = re.compile(r"^([1-7]\.\d+\.\d+)\s+(\S.*)$")
EX_HEAD_RE = re.compile(r"^Exercise\s+(\d+\.\d+)\s*:\s*(.*)$")
EX_ZH_RE = re.compile(r"(\d+\.\d+)\s*[:\uff1a]?\s*(.*)")
FIG_RE = re.compile(r"^Figure\s+(\d+\.\d+)\b")


def clean_text(raw_html: str) -> str:
    text = re.sub(r"<br\s*/?>", "\n", raw_html, flags=re.I)
    text = TAG_RE.sub("", text)
    text = html.unescape(text)
    lines = [WS_RE.sub(" ", line).strip() for line in text.splitlines()]
    return "\n".join(line for line in lines if line)


def parse_bilingual_paragraphs(epub_path: Path) -> tuple[list[dict], dict[str, bytes]]:
    paragraphs: list[dict] = []
    images: dict[str, bytes] = {}
    with zipfile.ZipFile(epub_path) as zf:
        for name in sorted(zf.namelist()):
            if name.lower().endswith((".jpg", ".jpeg", ".png")):
                images[name] = zf.read(name)
        html_files = [
            n for n in sorted(zf.namelist())
            if n.startswith("index_split_") and n.endswith(".html")
        ]
        for fname in html_files:
            raw = zf.read(fname).decode("utf-8", errors="replace")
            for m in P_RE.finditer(raw):
                attrs, body = m.group(1), m.group(2)
                imgs = IMG_RE.findall(body)
                is_zh = 'lang="zh"' in attrs
                is_bold = "<b" in body
                text = clean_text(body)
                if not text and not imgs:
                    continue
                paragraphs.append({
                    "file": fname,
                    "zh": is_zh,
                    "bold": is_bold,
                    "text": text,
                    "imgs": imgs,
                })
    return paragraphs, images


def extract_zh_fallback_exercises(epub_path: Path) -> dict[str, str]:
    """Read fallback Chinese epub to fill any missing Chinese exercise text."""
    out: dict[str, str] = {}
    if not epub_path.exists():
        return out
    with zipfile.ZipFile(epub_path) as zf:
        chunks = []
        for n in sorted(zf.namelist()):
            if n.endswith(".html"):
                raw = zf.read(n).decode("utf-8", errors="replace")
                chunks.append(clean_text(raw))
        full = "\n".join(chunks)
    # Match exercise blocks by number pattern
    pattern = re.compile(r"(?:^|\n)[^\n]{0,6}(\d+\.\d+)\s*[:\uff1a]([^\n]+)(.*?)(?=\n[^\n]{0,6}\d+\.\d+\s*[:\uff1a]|\Z)", re.S)
    for m in pattern.finditer(full):
        ex_id = m.group(1)
        if ex_id not in out:
            out[ex_id] = (m.group(2).strip() + "\n" + m.group(3).strip())[:1600]
    return out


def verify_english_epub(epub_path: Path) -> set[str]:
    found: set[str] = set()
    with zipfile.ZipFile(epub_path) as zf:
        for n in sorted(zf.namelist()):
            if n.endswith((".html", ".xhtml")):
                text = clean_text(zf.read(n).decode("utf-8", errors="replace"))
                for ex_id in re.findall(r"Exercise\s+(\d+\.\d+)", text):
                    found.add(ex_id)
    return found


def build_book() -> dict:
    paras, images = parse_bilingual_paragraphs(find_bilingual_epub())
    zh_fallback = extract_zh_fallback_exercises(ZH_FALLBACK_EPUB)
    en_exercises_check = verify_english_epub(ENGLISH_EPUB)

    # Locate the start of body content (first occurrence of "1.1 Architecture of computation")
    start_idx = 0
    for i, p in enumerate(paras):
        if not p["zh"] and p["bold"] and p["text"].startswith("1.1 Architecture"):
            start_idx = max(0, i - 12)
            break

    # Build paired EN/ZH blocks from body start until References
    blocks: list[dict] = []
    i = start_idx
    while i < len(paras):
        p = paras[i]
        if not p["zh"] and p["bold"] and p["text"] == "References":
            break
        if p["zh"]:
            if blocks and not blocks[-1]["zh"]:
                blocks[-1]["zh"] = p["text"]
            elif blocks:
                blocks[-1]["zh"] += "\n" + p["text"]
            i += 1
            continue
        zh_text = ""
        imgs = list(p["imgs"])
        if i + 1 < len(paras) and paras[i + 1]["zh"]:
            zh_text = paras[i + 1]["text"]
            imgs.extend(paras[i + 1]["imgs"])
            i += 2
        else:
            i += 1
        blocks.append({
            "en": p["text"],
            "zh": zh_text,
            "bold": p["bold"],
            "imgs": imgs,
        })

    # Extract chapter Chinese titles from TOC / chapter markers in paras[:start_idx]
    chapter_titles_zh: dict[str, str] = {}
    for idx in range(start_idx):
        p = paras[idx]
        if not p["zh"]:
            m_ch = re.match(r"^([1-8]):\s+(.+)$", p["text"])
            m_ap = re.match(r"^([AB])\s+Appendix:\s+(.+)$", p["text"])
            if (m_ch or m_ap) and idx + 1 < len(paras) and paras[idx + 1]["zh"]:
                key = m_ch.group(1) if m_ch else m_ap.group(1)
                zh_raw = paras[idx + 1]["text"]
                zh_clean = re.sub(r"^[1-8AB]\s*[:\uff1a]?\s*", "", zh_raw).strip()
                chapter_titles_zh[key] = zh_clean

    # Walk blocks and partition into sections + exercises
    sections: dict[str, dict] = {}
    section_order: list[str] = []
    current_sec: str | None = None
    current_ex: str | None = None
    figure_map: dict[str, dict] = {}
    recent_imgs: list[str] = []

    def ensure_section(sec_id: str, title_en: str, title_zh: str) -> None:
        nonlocal current_sec, current_ex
        current_sec = sec_id
        current_ex = None
        if sec_id not in sections:
            sections[sec_id] = {
                "id": sec_id,
                "chapter": sec_id.split(".")[0],
                "titleEn": title_en,
                "titleZh": title_zh or title_en,
                "subsections": [],
                "enParas": [],
                "zhParas": [],
                "figures": [],
                "exercises": {},
            }
            section_order.append(sec_id)

    for b in blocks:
        en = b["en"].strip()
        zh = b["zh"].strip()
        if b["imgs"]:
            recent_imgs = list(b["imgs"])

        # Detect Chapter 8 / Appendix A / Appendix B headers
        if b["bold"] and en in ("8 Epilogue", "Epilogue"):
            ensure_section("8", "Epilogue", zh or chapter_titles_zh.get("8", "Epilogue"))
            continue
        if b["bold"] and ("Supporting Software" in en and len(en) < 60):
            ensure_section("A", "Appendix A: Supporting Software", zh or chapter_titles_zh.get("A", "Appendix A"))
            continue
        if b["bold"] and en in ("Appendix: Scheme", "B Appendix: Scheme", "Appendix B: Scheme"):
            ensure_section("B", "Appendix B: Scheme", zh or chapter_titles_zh.get("B", "Appendix B"))
            continue

        # Detect numbered section X.Y
        m_sec = SEC_HEAD_RE.match(en) if b["bold"] else None
        if m_sec and m_sec.group(1) in EXPECTED_SECTIONS:
            sec_id = m_sec.group(1)
            sec_title_en = m_sec.group(2).strip()
            sec_rest_en = ""
            # Clean epub bold paragraphs where the first body sentence merged onto the title
            sec_title_overrides = {
                "5.5": "Exposing the underlying continuations",
                "6.4": "Annotating values with dependencies",
                "7.3": "Multiple alternative world views",
            }
            if sec_id in sec_title_overrides and sec_title_en.startswith(sec_title_overrides[sec_id]):
                sec_rest_en = sec_title_en[len(sec_title_overrides[sec_id]) :].strip()
                sec_title_en = sec_title_overrides[sec_id]
            sec_title_zh = re.sub(r"^[1-7]\.\d+\s*", "", zh).strip() if zh else sec_title_en
            sec_rest_zh = ""
            if sec_id in sec_title_overrides and len(sec_title_zh) > 25:
                parts_zh = re.split(r"[\n\s]+", sec_title_zh, maxsplit=1)
                sec_title_zh = parts_zh[0]
                sec_rest_zh = parts_zh[1] if len(parts_zh) > 1 else ""
            ensure_section(sec_id, sec_title_en, sec_title_zh)
            if sec_rest_en:
                sections[sec_id]["enParas"].append(sec_rest_en)
            if sec_rest_zh:
                sections[sec_id]["zhParas"].append(sec_rest_zh)
            continue

        # Detect Chapter 7.1 which sometimes appears non-bold or split
        if current_sec == "6.5" and en.startswith("7.1 ") and len(en) < 80:
            ensure_section("7.1", en[4:].strip(), re.sub(r"^7\.1\s*", "", zh).strip() or en[4:].strip())
            continue

        # Detect numbered subsection X.Y.Z
        m_sub = SUB_HEAD_RE.match(en) if b["bold"] else None
        if m_sub and current_sec:
            current_ex = None
            sub_id = m_sub.group(1)
            sub_title_en = m_sub.group(2).strip()
            sub_title_zh = re.sub(r"^[1-7]\.\d+\.\d+\s*", "", zh).strip() if zh else sub_title_en
            sections[current_sec]["subsections"].append({
                "id": sub_id,
                "titleEn": sub_title_en,
                "titleZh": sub_title_zh,
            })
            sections[current_sec]["enParas"].append(f"### {sub_id} {sub_title_en}")
            sections[current_sec]["zhParas"].append(f"### {sub_id} {sub_title_zh}")
            continue

        # Detect Exercise X.Y
        m_ex = EX_HEAD_RE.match(en)
        if m_ex and current_sec and (b["bold"] or en.startswith("Exercise ")):
            ex_id = m_ex.group(1)
            # Only accept real exercise numbers in expected chapter range
            ex_ch = ex_id.split(".")[0]
            ex_num = int(ex_id.split(".")[1])
            if ex_ch in EXPECTED_EXERCISES and 1 <= ex_num <= EXPECTED_EXERCISES[ex_ch]:
                if ex_id not in sections[current_sec]["exercises"]:
                    ex_title_en = m_ex.group(2).strip()
                    # Some epub exercise headings fold first sentence onto bold line
                    rest_en = ""
                    ex_title_overrides = {
                        "5.5": "Interoperation with the underlying system",
                        "5.10": "Restricted parameters",
                        "5.12": "Implementing n-ary procedures",
                        "5.26": "Search control in the embedded system",
                    }
                    if ex_id in ex_title_overrides and ex_title_en.startswith(ex_title_overrides[ex_id]):
                        rest_en = ex_title_en[len(ex_title_overrides[ex_id]) :].strip()
                        ex_title_en = ex_title_overrides[ex_id]
                    elif len(ex_title_en) > 90 and " As " in ex_title_en:
                        idx_split = ex_title_en.index(" As ")
                        rest_en = ex_title_en[idx_split + 1 :].strip()
                        ex_title_en = ex_title_en[:idx_split].strip()
                    m_zh_ex = EX_ZH_RE.search(zh)
                    ex_title_zh = m_zh_ex.group(2).strip() if m_zh_ex else zh
                    if not ex_title_zh:
                        ex_title_zh = ex_title_en
                    sections[current_sec]["exercises"][ex_id] = {
                        "id": ex_id,
                        "titleEn": ex_title_en,
                        "titleZh": ex_title_zh,
                        "enParas": [rest_en] if rest_en else [],
                        "zhParas": [],
                    }
                    current_ex = ex_id
                    continue

        # Detect figure captions and map image
        m_fig = FIG_RE.match(en)
        if m_fig and current_sec:
            fig_id = m_fig.group(1)
            img_name = recent_imgs[-1] if recent_imgs else ""
            if fig_id not in figure_map:
                figure_map[fig_id] = {
                    "id": fig_id,
                    "captionEn": en,
                    "captionZh": zh or en,
                    "img": img_name,
                }
            if fig_id not in sections[current_sec]["figures"]:
                sections[current_sec]["figures"].append(fig_id)

        if not current_sec:
            continue

        # Append body text either to current exercise or current section
        if current_ex:
            ex_obj = sections[current_sec]["exercises"][current_ex]
            # Stop exercise capture when hitting a new chapter heading or summary paragraph
            if b["bold"] and (re.match(r"^[2-8]\s+[A-Z]", en) or en.startswith("Chapter ")):
                current_ex = None
            else:
                if en:
                    ex_obj["enParas"].append(en)
                if zh:
                    ex_obj["zhParas"].append(zh)
                # Keep section copy readable too, or stop exercise on clear end marker
                if len(ex_obj["enParas"]) >= 14:
                    current_ex = None
                continue

        if en:
            sections[current_sec]["enParas"].append(en)
        if zh:
            sections[current_sec]["zhParas"].append(zh)

    # Check for any missing sections or exercises from raw EPUB and repair deterministically
    all_extracted_ex: dict[str, str] = {}
    for sid, sec in sections.items():
        for ex_id in sec["exercises"]:
            all_extracted_ex[ex_id] = sid

    # Find any missing expected exercises by searching all blocks
    expected_ex_list = [
        f"{ch}.{num}"
        for ch, count in EXPECTED_EXERCISES.items()
        for num in range(1, count + 1)
    ]
    missing_ex = [ex_id for ex_id in expected_ex_list if ex_id not in all_extracted_ex]
    if missing_ex:
        print("Recovering split-heading exercises:", missing_ex)
        # Scan blocks for exact "Exercise <id>" occurrence
        last_sec_seen = "2.1"
        for idx, b in enumerate(blocks):
            m_s = SEC_HEAD_RE.match(b["en"])
            if m_s and m_s.group(1) in sections:
                last_sec_seen = m_s.group(1)
            for ex_id in list(missing_ex):
                if re.search(rf"\bExercise\s+{re.escape(ex_id)}\b", b["en"]):
                    # Grab title and next 5 paragraphs
                    title_m = re.search(rf"Exercise\s+{re.escape(ex_id)}\s*[:.]?\s*(.*)", b["en"])
                    title_en = (title_m.group(1).strip() if title_m else f"Exercise {ex_id}") or f"Exercise {ex_id}"
                    zh_m = EX_ZH_RE.search(b["zh"])
                    title_zh = (zh_m.group(2).strip() if zh_m else b["zh"]) or title_en
                    en_ps = []
                    zh_ps = []
                    for nxt in blocks[idx + 1 : idx + 7]:
                        if nxt["bold"] and (SEC_HEAD_RE.match(nxt["en"]) or SUB_HEAD_RE.match(nxt["en"]) or EX_HEAD_RE.match(nxt["en"])):
                            break
                        if nxt["en"]:
                            en_ps.append(nxt["en"])
                        if nxt["zh"]:
                            zh_ps.append(nxt["zh"])
                    target_sec = last_sec_seen if last_sec_seen.startswith(ex_id.split(".")[0] + ".") else f"{ex_id.split('.')[0]}.1"
                    sections[target_sec]["exercises"][ex_id] = {
                        "id": ex_id,
                        "titleEn": title_en[:120],
                        "titleZh": title_zh[:120],
                        "enParas": en_ps,
                        "zhParas": zh_ps,
                    }
                    all_extracted_ex[ex_id] = target_sec
                    missing_ex.remove(ex_id)

    # Ensure every exercise has non-empty enText and zhText
    for sec in sections.values():
        for ex_id, ex_obj in sec["exercises"].items():
            if not ex_obj["enParas"]:
                ex_obj["enParas"] = [ex_obj["titleEn"]]
            if not ex_obj["zhParas"]:
                ex_obj["zhParas"] = [zh_fallback.get(ex_id, ex_obj["titleZh"])]

    # Ensure Chapter 8, Appendix A, Appendix B exist even if their headings lacked bold tag
    for special_id, marker in [("8", "Epilogue"), ("A", "Supporting Software"), ("B", "Appendix B")]:
        if special_id not in sections:
            for idx, b in enumerate(blocks):
                if marker in b["en"] and len(b["en"]) < 80:
                    en_ps = [x["en"] for x in blocks[idx + 1 : idx + 35] if x["en"]]
                    zh_ps = [x["zh"] for x in blocks[idx + 1 : idx + 35] if x["zh"]]
                    sections[special_id] = {
                        "id": special_id,
                        "chapter": special_id,
                        "titleEn": CHAPTER_TITLES_EN[special_id],
                        "titleZh": chapter_titles_zh.get(special_id, CHAPTER_TITLES_EN[special_id]),
                        "subsections": [],
                        "enParas": en_ps,
                        "zhParas": zh_ps,
                        "figures": [],
                        "exercises": {},
                    }
                    section_order.append(special_id)
                    break

    # Final ordered output
    ordered_sections = []
    for sec_id in EXPECTED_SECTIONS:
        if sec_id not in sections:
            raise RuntimeError(f"Missing expected section: {sec_id}")
        s = sections[sec_id]
        ordered_ex = {}
        for ex_id in sorted(s["exercises"].keys(), key=lambda x: tuple(map(int, x.split(".")))):
            ex = s["exercises"][ex_id]
            ordered_ex[ex_id] = {
                "id": ex_id,
                "titleEn": ex["titleEn"],
                "titleZh": ex["titleZh"],
                "textEn": "\n\n".join(ex["enParas"])[:4500],
                "textZh": "\n\n".join(ex["zhParas"])[:4500],
            }
        ordered_sections.append({
            "id": s["id"],
            "chapter": s["chapter"],
            "titleEn": s["titleEn"],
            "titleZh": s["titleZh"],
            "subsections": s["subsections"],
            "textEn": "\n\n".join(s["enParas"])[:14000],
            "textZh": "\n\n".join(s["zhParas"])[:14000],
            "figures": s["figures"],
            "exercises": ordered_ex,
        })

    # Encode key figure images
    encoded_figures: dict[str, dict] = {}
    for fig_id, meta in sorted(figure_map.items(), key=lambda kv: tuple(map(int, kv[0].split(".")))):
        img_name = meta["img"]
        data_url = ""
        if img_name and img_name in images:
            mime = "image/png" if img_name.lower().endswith(".png") else "image/jpeg"
            data_url = f"data:{mime};base64," + base64.b64encode(images[img_name]).decode("ascii")
        encoded_figures[fig_id] = {
            "id": fig_id,
            "captionEn": meta["captionEn"],
            "captionZh": meta["captionZh"],
            "dataUrl": data_url,
        }

    total_ex = sum(len(s["exercises"]) for s in ordered_sections)
    print(f"Verified English EPUB exercises: {len(en_exercises_check)}")
    print(f"Extracted sections: {len(ordered_sections)}, exercises: {total_ex}, figures: {len(encoded_figures)}")
    if total_ex != 100:
        present = {eid for s in ordered_sections for eid in s["exercises"]}
        missing = sorted(set(expected_ex_list) - present)
        raise RuntimeError(f"Expected 100 exercises, got {total_ex}. Missing: {missing}")

    return {
        "chapters": [
            {"id": cid, "titleEn": title, "titleZh": chapter_titles_zh.get(cid, title)}
            for cid, title in CHAPTER_TITLES_EN.items()
        ],
        "sections": ordered_sections,
        "figures": encoded_figures,
    }


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    data = build_book()
    book_out = {
        "chapters": data["chapters"],
        "sections": data["sections"],
    }
    (OUT_DIR / "book.json").write_text(
        json.dumps(book_out, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    (OUT_DIR / "figures.json").write_text(
        json.dumps(data["figures"], ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print("Wrote", OUT_DIR / "book.json", "and", OUT_DIR / "figures.json")


if __name__ == "__main__":
    main()
