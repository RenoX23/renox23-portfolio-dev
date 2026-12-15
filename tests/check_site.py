"""Check the published HTML against the public asset boundary."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]


class Inventory(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.urls = []
        self.summaries = 0

    def handle_starttag(self, tag, attrs):
        fields = dict(attrs)
        if "id" in fields:
            assert fields["id"] not in self.ids, fields["id"]
            self.ids.add(fields["id"])
        self.urls.extend(fields[key] for key in ("href", "src") if key in fields)
        self.summaries += tag == "summary"
        if tag == "img":
            assert fields.get("alt")


page = Inventory()
page.feed((ROOT / "index.html").read_text(encoding="utf-8-sig"))
for url in page.urls:
    target = urlsplit(url)
    if target.scheme:
        assert target.scheme in {"https", "mailto"}, url
    elif target.path:
        assert target.path in {"style.css", "site.js"} or target.path.startswith("assets/"), url
        assert (ROOT / target.path).is_file(), url
    elif target.fragment:
        assert target.fragment in page.ids, url
assert page.summaries >= 20
print(f"Checked {len(page.urls)} references and {page.summaries} expandable items")
