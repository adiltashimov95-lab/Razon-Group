"""Run from the repository root with Python Playwright and Chromium after changing pages or content."""
import json
import mimetypes
import os
from html import escape
from pathlib import Path
from playwright.sync_api import sync_playwright

base = os.getenv("SITE_URL", "https://razongroup.kz/").rstrip("/") + "/"
pages = json.loads(Path("assets/pages.js").read_text().removeprefix("export default ").strip().rstrip(";"))
urls = {}
for route, meta in pages.items():
    folder = route.strip("/")
    url = base + (folder + "/" if folder else "")
    urls[url] = Path(folder) / "index.html"

def serve(request):
    url = request.request.url.split("?")[0]
    if url in urls:
        return request.fulfill(content_type="text/html", body=template(url, urls[url], ""))
    elif url.startswith(base + "assets/"):
        file = Path(url[len(base):])
    else:
        return request.abort()
    request.fulfill(path=file, content_type=mimetypes.guess_type(file)[0] or "application/octet-stream")

def template(url, file, body, search_tags=""):
    meta = pages["/" + url[len(base):].strip("/")]
    assets = "../" * len(file.parent.parts) + "assets/"
    return f'''<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{escape(meta["title"])}</title>
  <meta name="description" content="{escape(meta["description"])}">
  <link rel="canonical" href="{escape(url)}">
  <link rel="icon" href="{assets}images/favicon-razon.png">
  <link rel="stylesheet" href="{assets}styles.css">
  <link rel="stylesheet" href="{assets}wagons.css?v=20261229-stroke">
  <link rel="stylesheet" href="{assets}rail.css?v=20261229-motion">
  <link rel="stylesheet" href="{assets}about.css?v=20261219-ab1">
  <link rel="stylesheet" href="{assets}glass.css?v=20261229-contacts">
  <link rel="stylesheet" href="{assets}enquiry.css?v=1">
  {search_tags}
  <script type="module" src="{assets}analytics.js?v=6"></script>
</head>
<body>
  <div id="root">{body}</div>
  <script type="module" src="{assets}app.js?v=20261229-contacts"></script>
</body>
</html>
'''

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    page = browser.new_page()
    page.set_default_timeout(60000)
    page.route("**/*", serve)
    errors = []
    page.on("pageerror", lambda err: (print(err, flush=True),errors.append(str(err))))
    output = {}
    for url, file in urls.items():
        print(url,flush=True)
        page.goto(url)
        page.wait_for_selector("main h1", timeout=30000)
        assert not errors, errors
        body = page.locator("#root").evaluate("""root => {
          const copy = root.cloneNode(true);
          // The generated fallback must not inherit the build browser's scroll position.
          copy.querySelector(".geo-canvas")?.classList.remove("routes-paused");
          for (const form of copy.querySelectorAll('form')) {
            const link = document.createElement('a');
            link.href = 'mailto:info@razongroup.kz';
            link.className = 'btn btn-accent';
            link.textContent = 'Написать на info@razongroup.kz';
            form.replaceWith(link);
          }
          for (const a of copy.querySelectorAll('a[href]')) {
            if (a.origin === location.origin && !a.pathname.endsWith('/') && !a.pathname.split('/').pop().includes('.')) a.pathname += '/';
          }
          return copy.innerHTML;
        }""")
        page.wait_for_selector("#rg-schema", state="attached", timeout=30000)
        tags = page.locator('head #rg-schema, head meta[property^="og:"]').evaluate_all("els => els.map(el=>el.outerHTML)")
        assert len(tags) == 7, url
        output[file] = template(url, file, body, "\n  ".join(tags))
    for file, html in output.items():
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(html)
    browser.close()

locations = "\n".join(f"  <url><loc>{escape(url)}</loc></url>" for url in sorted(urls))
Path("sitemap.xml").write_text(f'''<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
{locations}
</urlset>
''')
Path("robots.txt").write_text(f"User-agent: *\nAllow: /\nDisallow: /send.php\nDisallow: /totals.php\nClean-param: utm_source&utm_medium&utm_campaign&utm_content&utm_term&yclid&gclid&fbclid&ymclid /\n\nSitemap: {base}sitemap.xml\n")
