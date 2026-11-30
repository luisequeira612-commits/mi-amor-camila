#!/usr/bin/env python3
"""Non-destructive checks for the Mi amor, Camila static site."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
HTML = ROOT / "index.html"
CSS = ROOT / "assets" / "css" / "styles.css"
JS = ROOT / "assets" / "js" / "main.js"
source = HTML.read_text(encoding="utf-8")
js_source = JS.read_text(encoding="utf-8")

class SiteParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.links = []
        self.stylesheets = []
        self.scripts = []
        self.inline_scripts = []
        self._in_inline_script = False
        self._script_parts = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "a" and attrs.get("href", "").startswith("#"):
            self.links.append(attrs["href"][1:])
        if tag == "link" and attrs.get("rel") == "stylesheet":
            self.stylesheets.append(attrs.get("href", ""))
        if tag == "script":
            self.scripts.append(attrs.get("src", ""))
            if not attrs.get("src"):
                self._in_inline_script = True
                self._script_parts = []

    def handle_data(self, data):
        if self._in_inline_script:
            self._script_parts.append(data)

    def handle_endtag(self, tag):
        if tag == "script" and self._in_inline_script:
            self.inline_scripts.append("".join(self._script_parts))
            self._in_inline_script = False

parser = SiteParser()
parser.feed(source)
parser.close()

duplicates = [value for value, count in Counter(parser.ids).items() if count > 1]
assert not duplicates, f"Duplicate HTML ids: {duplicates}"

id_set = set(parser.ids)
missing_targets = sorted(set(parser.links) - id_set)
assert not missing_targets, f"Internal links with missing targets: {missing_targets}"

required_ids = {
    "contenido", "inicio", "tiempo", "historia", "carta", "razones",
    "promesas", "futuro", "recuerdos", "abre", "sorpresa", "juego",
    "cancion", "days", "hours", "minutes", "seconds", "reasons",
    "promises", "surpriseBtn", "nextQuestion", "sharePage",
    "loveLetterDialog", "albumDialog", "capsuleDialog",
}
missing_ids = sorted(required_ids - id_set)
assert not missing_ids, f"Required page elements are missing: {missing_ids}"

assert "assets/css/styles.css" in parser.stylesheets, (
    f"Local stylesheet reference is missing: {parser.stylesheets}"
)
assert CSS.is_file(), "Linked stylesheet is missing"
assert parser.scripts == ["assets/js/main.js"], (
    f"Unexpected script references: {parser.scripts}"
)
assert not parser.inline_scripts, "Inline JavaScript should remain extracted"
assert JS.is_file(), "Linked JavaScript file is missing"
assert 'if ("IntersectionObserver" in window)' in js_source, (
    "Scroll navigation must not break browsers without IntersectionObserver"
)
assert 'document.addEventListener("visibilitychange"' in js_source, (
    "Live counters should refresh when the page becomes visible again"
)

for name in ("reasons", "promises"):
    match = re.search(rf"const {name}\s*=\s*\[(.*?)\];", js_source, re.S)
    assert match, f"Could not find the {name} content array"
    entries = re.findall(r'"(?:\\.|[^"\\])*"', match.group(1))
    assert len(entries) == 100, f"Expected 100 {name}, found {len(entries)}"

with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8") as js_file:
    js_file.write(js_source)
    js_file.flush()
    result = subprocess.run(
        ["node", "--check", js_file.name],
        capture_output=True,
        text=True,
        check=False,
    )
    assert result.returncode == 0, f"JavaScript syntax error:\n{result.stderr}"

print("Site checks passed: unique IDs, valid internal links, required features,")
print("external CSS/JS assets, 100 reasons, 100 promises, and valid JavaScript.")
