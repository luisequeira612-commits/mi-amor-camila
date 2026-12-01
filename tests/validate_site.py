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
EDITORIAL_CSS = ROOT / "assets" / "css" / "editorial.css"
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
        self.buttons = []
        self.dialogs = []
        self.images = []
        self.external_blank_links = []
        self.photo_slots = 0
        self._in_inline_script = False
        self._script_parts = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "button":
            self.buttons.append(attrs)
        if tag == "dialog":
            self.dialogs.append(attrs)
        if tag == "img":
            self.images.append(attrs)
        if tag == "a" and attrs.get("target") == "_blank":
            self.external_blank_links.append(attrs)
        if tag == "button" and "photo-open" in attrs.get("class", "").split():
            self.photo_slots += 1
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

# Basic accessibility and safe-markup guardrails.
assert '<html lang="es">' in source, "The document must declare Spanish as its language"
assert re.search(r'<meta\s+name=["\']viewport["\']', source), "Responsive viewport metadata is missing"
assert re.search(r'<main\b[^>]*id=["\']contenido["\']', source), "Main content landmark is missing"
assert re.search(r'<a\b[^>]*class=["\'][^"\']*skip-link', source), "Keyboard skip link is missing"
assert parser.photo_slots == 3, f"Expected to preserve 3 empty photo placeholders, found {parser.photo_slots}"

buttons_without_type = [button for button in parser.buttons if button.get("type") not in {"button", "submit", "reset"}]
assert not buttons_without_type, f"Buttons without an explicit valid type: {buttons_without_type}"

for dialog in parser.dialogs:
    label_id = dialog.get("aria-labelledby")
    assert label_id and label_id in set(parser.ids), (
        f"Dialog needs an aria-labelledby target: {dialog}"
    )

for image in parser.images:
    assert "alt" in image, f"Image missing alt text: {image}"

for link in parser.external_blank_links:
    rel = set(link.get("rel", "").lower().split())
    assert {"noopener", "noreferrer"}.issubset(rel), (
        f"External target=_blank link must use rel=noopener noreferrer: {link}"
    )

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
assert "assets/css/editorial.css" in parser.stylesheets, "Editorial visual layer is not linked"
assert EDITORIAL_CSS.is_file(), "Editorial visual stylesheet is missing"
assert parser.stylesheets.index("assets/css/styles.css") < parser.stylesheets.index("assets/css/editorial.css"), (
    "Editorial styles must load after the base stylesheet"
)
assert parser.scripts == ["assets/js/main.js"], (
    f"Unexpected script references: {parser.scripts}"
)
assert not parser.inline_scripts, "Inline JavaScript should remain extracted"
assert JS.is_file(), "Linked JavaScript file is missing"
assert 'if ("IntersectionObserver" in window)' in js_source, (
    "Scroll navigation must not break browsers without IntersectionObserver"
)
assert "container.replaceChildren(fragment)" in js_source, (
    "Content lists should be rendered with safe DOM nodes"
)
assert "document.createTextNode(value)" in js_source, (
    "List content must be inserted as text, not interpreted as HTML"
)
assert "container.innerHTML" not in js_source, (
    "Avoid injecting list content through innerHTML"
)
assert ".innerHTML" not in js_source, (
    "Avoid injecting dynamic page content through innerHTML"
)
assert "answerContainer.replaceChildren(answerButtons)" in js_source, (
    "Quiz answers should be rendered with safe DOM nodes"
)
assert 'document.addEventListener("visibilitychange"' in js_source, (
    "Live counters should refresh when the page becomes visible again"
)
assert "function updateLiveDisplays()" in js_source, "Shared live display updater is missing"
assert "if(document.hidden)return;" in js_source, "Live timers should pause while the page is hidden"
assert js_source.count("setInterval(") == 1, "Live counters should use a single shared interval"
assert js_source.count('addEventListener("toggle"') + js_source.count("addEventListener('toggle'") == 1, (
    "Letter cards should register exactly one toggle listener"
)
assert 'document.querySelectorAll(".letter-card").forEach(card=>' in js_source, (
    "Letter cards should keep the single-open accordion behavior"
)


for name in ("reasons", "promises"):
    match = re.search(rf"const {name}\s*=\s*\[(.*?)\];", js_source, re.S)
    assert match, f"Could not find the {name} content array"
    entries = re.findall(r'"(?:\\.|[^"\\])*"', match.group(1))
    assert len(entries) == 100, f"Expected 100 {name}, found {len(entries)}"
    without_strings = re.sub(r'"(?:\\.|[^"\\])*"', '""', match.group(1))
    slots = without_strings.split(",")
    assert all(slot.strip() for slot in slots[:-1]), (
        f"The {name} array contains an empty item (an index gap)"
    )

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
print("external CSS/JS assets, accessible markup, three empty photo slots,")
print("100 reasons, 100 promises, and valid JavaScript.")
