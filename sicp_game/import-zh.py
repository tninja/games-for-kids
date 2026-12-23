"""Import the bilingual Ebook Translator EPUB. Preserve original Scheme blocks."""
import base64
import json
import re
import sys
import xml.etree.ElementTree as xml
from pathlib import Path
from zipfile import ZipFile


def plain(element):
    return "".join(element.itertext()).strip()


def code(element):
    text = element.text or ""
    for child in element:
        if child.get("lang") != "zh":
            if child.tag.endswith("}br"):
                if child.get("class"):
                    text += "\n"
            else:
                text += code(child)
        text += child.tail or ""
    return text.replace("\xa0", " ").strip("\n")


def translated(element):
    if element.get("lang") == "zh":
        yield plain(element)
    elif element.tag.endswith("}tt"):
        yield code(element)
    elif element.tag.endswith("}img"):
        name = element.get("src")
        assert re.fullmatch(r"images/\d+\.jpg", name)
        figures[name] = base64.b64encode(epub.read(name)).decode()
        yield "[[" + name + "]]"
    else:
        for child in element:
            yield from translated(child)


root = Path(__file__).resolve().parent.parent / "docs" / "sicp_game"
chapters, exercises, figures = {}, {}, {}
intro = {13: "1", 18: "2", 25: "3", 32: "4", 38: "5"}
with ZipFile(sys.argv[1]) as epub:
    for name in sorted(epub.namelist()):
        match = re.match(r"index_split_(\d+).*\.html$", name)
        if not match:
            continue
        part = int(match[1])
        if not 13 <= part <= 43 or part in (17, 24, 31, 37):
            continue
        if part in intro:
            section = chapters[intro[part]] = []
            block = section
        body = xml.fromstring(epub.read(name)).find("{*}body")
        for i, el in enumerate(body):
            if not el.get("lang"):
                text = " ".join(plain(el).split())
                heading = re.match(r"^(\d+(?:\.\d+)+)\b", text)
                problem = re.match(r"^Exercise\s+(\d+\.\d+)\b", text)
                if heading and re.search(r"}h[2345]$", el.tag):
                    section = chapters[heading[1]] = []
                    block = section
                elif problem:
                    block = exercises[problem[1]] = []
                elif el.tag.endswith("}div") and el.find(".//{*}sup") is not None:
                    block = section
                if i+1 < len(body) and body[i+1].get("lang") == "zh":
                    continue
            block.extend(t for t in translated(el) if t.strip())

for entries, ref in [(chapters, "lessons"), (exercises, "exercises")]:
    expected = json.loads((root / (ref + ".json")).read_text())
    assert set(entries) == set(expected), set(expected) ^ set(entries)
    for key in entries:
        entries[key] = "\n\n".join(entries[key])
        assert entries[key], key
output = dict(chapters=chapters, exercises=exercises, figures=figures)
(root / "zh.json").write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n")
print(len(chapters), len(exercises), len(figures))
