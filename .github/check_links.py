"""Check the routes, fragments and assets served by the portfolio."""

from functools import cache
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree


ROOT = Path(__file__).resolve().parents[1]
SITE = "https://edgardcuevas.github.io/portfolio/"
SITE_URL = urlsplit(SITE)


class Page(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.references = []
        self.feed(source)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        for key in ("href", "src", "data-lightbox"):
            if attrs.get(key):
                self.references.append((self.getpos()[0], attrs[key]))
        for candidate in attrs.get("srcset", "").split(","):
            parts = candidate.split()
            if parts:
                self.references.append((self.getpos()[0], parts[0]))
        if tag == "meta" and attrs.get("content"):
            if attrs.get("property") in {"og:url", "og:image"} or attrs.get("name") == "twitter:image":
                self.references.append((self.getpos()[0], attrs["content"]))


@cache
def read_page(path):
    return Page(path.read_text(encoding="utf-8"))


def check_reference(reference, source_url):
    target = urlsplit(urljoin(source_url, reference))
    if target.scheme not in {"http", "https"} or target.netloc != SITE_URL.netloc:
        return None
    if not target.path.startswith(SITE_URL.path):
        return "outside the published portfolio path"
    relative_path = unquote(target.path.removeprefix(SITE_URL.path))
    local_path = ROOT / relative_path
    if local_path.is_dir():
        local_path /= "index.html"
    if not local_path.is_file():
        return "missing file"
    if target.fragment and local_path.suffix == ".html":
        if unquote(target.fragment) not in read_page(local_path).ids:
            return "missing section"
    return None


def main():
    errors = []
    count = 0
    for path in sorted(ROOT.rglob("*.html")):
        relative = path.relative_to(ROOT).as_posix()
        for line, reference in read_page(path).references:
            count += 1
            problem = check_reference(reference, urljoin(SITE, relative))
            if problem:
                errors.append(f"{relative}:{line} {reference} ({problem})")

    for location in ElementTree.parse(ROOT / "sitemap.xml").findall(".//{*}loc"):
        count += 1
        problem = check_reference(location.text, SITE)
        if problem:
            errors.append(f"sitemap.xml {location.text} ({problem})")

    if errors:
        raise SystemExit("\n".join(errors))
    print(f"Checked {count} references in local HTML and sitemap.")


if __name__ == "__main__":
    main()
