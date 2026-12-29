"""Synchronise the shared site shell without overwriting the content of each page.

Run with Python 3.10+ from any directory. No dependencies or web server required.
The homepage is the source for the header, footer, dialogs, quote form and assets.
Each page owns its main content, structured data and social image.
"""
import argparse
import json
import re
from html import escape
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://razongroup.kz"
CATALOG = ROOT / "assets/pages.js"
COST = "/raschet-stoimosti-perevozki"
HEADER = re.compile(r"<header\b.*?</header>", re.S)
FOOTER = re.compile(r"<footer\b.*?</dialog>(?=\s*</div></div>\s*</body>)", re.S)
ASSETS = re.compile(r'  <link rel="preload" href="/assets/fonts/.*?forms\.js[^"]*" defer></script>', re.S)
QUOTE = re.compile(r'<form class="rg-enquiry rg-quote".*?</form>', re.S)


def replace_one(pattern, html, value):
    parts = list(pattern.finditer(html))
    if len(parts) != 1:
        raise ValueError(f"Expected one match for {pattern.pattern}, got {len(parts)}")
    return html[:parts[0].start()] + value + html[parts[0].end():]


def inner_links(markup):
    def target(match):
        anchor = match[1]
        return 'href="/"' if anchor == 'top' else f'href="/#{anchor}"'
    return re.sub(r'href="#(top|services|rolling-stock|geography|about|workflow|trust|request)"',
                  target, markup)


def metadata(html, route, meta):
    html, sep, body = html.partition("</head>")
    url = SITE + route.rstrip('/') + '/'
    title, description = escape(meta["title"]), escape(meta["description"])
    image = escape(SITE + "/" + meta.get("image", "assets/images/hero.webp"))
    tags = {"title": title, "description": description, "url": url, "image": image}
    html = replace_one(re.compile(r'<title>.*?</title>'), html, f'<title>{title}</title>')
    for kind, key, value in [('meta name', 'description', description),
                             ('link rel', 'canonical', url),
                             *(('meta property', f'og:{k}', v) for k, v in tags.items())]:
        field = "href" if kind == "link rel" else "content"
        start = f'<{kind}="{key}" {field}="'
        html = replace_one(re.compile(re.escape(start) + r'[^"]*">'), html, start + value + '">')
    return html + sep + body


def render():
    catalog = json.loads(CATALOG.read_text().removeprefix("export default ").strip().rstrip(";"))
    home = (ROOT / "index.html").read_text()
    header = inner_links(HEADER.search(home)[0]).replace(
        '<header class="sticky top-0 z-40">', '<header class="sticky top-0 z-40 rg-scrolled">')
    footer = inner_links(FOOTER.search(home)[0])
    assets = ASSETS.search(home)[0]
    quote = QUOTE.search(home)[0]
    paths = {route: ROOT / route.strip("/") / "index.html" for route in catalog}
    paths.update({"/404.html": ROOT / "404.html", "/privacy.html": ROOT / "privacy.html"})
    result = {}
    for route, path in paths.items():
        html = path.read_text()
        if route != "/":
            html = replace_one(HEADER, html, header)
            html = replace_one(FOOTER, html, footer)
            links = assets
            if route == "/404.html":
                links = re.sub(r'  <script type="module" src="/assets/analytics\.js[^"]*"></script>\n', '', links)
            html = replace_one(ASSETS, html, links)
        if route == COST:
            html = replace_one(QUOTE, html, quote)
        if route in catalog:
            html = metadata(html, route, catalog[route])
            json.loads(re.search(r'<script [^>]*id="rg-schema"[^>]*>(.*?)</script>', html, re.S)[1])
        if html.count("<main ") != 1 or len(re.findall(r'<h1\b', html)) != 1:
            raise ValueError(f"Check main and h1 in {route}")
        result[path] = html
    result[ROOT / 'sitemap.xml'] = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + ''.join(f"  <url><loc>{SITE}{route.rstrip('/')}/</loc></url>\n" for route in sorted(catalog))
        + '</urlset>\n')
    for path, html in result.items():
        for link in re.findall(r'\b(?:src|href|data-logo|action)="(/[^"]*)"', html):
            target = ROOT / urlsplit(link).path.lstrip('/')
            if target.is_dir():
                target = target / 'index.html'
            if not target.is_file():
                raise ValueError(f"Missing {link} in {path.relative_to(ROOT)}")
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Fail for stale files without writing them')
    args = parser.parse_args()
    result = render()
    changed = [path for path, html in result.items() if not path.exists() or path.read_text() != html]
    for path in changed:
        print(path.relative_to(ROOT))
        if not args.check:
            path.write_text(result[path])
    if changed and args.check:
        raise SystemExit("Run python3 tools/render.py and review the changes.")
    print(f"Checked {len(result) - 1} pages and sitemap.xml, updated {len(changed)} files.")


if __name__ == "__main__":
    main()
