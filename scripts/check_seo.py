"""Validate the generated site, not just the source templates. No dependencies."""
from datetime import datetime, timezone
import json
import re
import subprocess
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
SITE = "https://funput.app"
PLATFORMS = ("macos", "windows", "linux", "ios", "android")
SPONSOR_IMAGES = {"/donate/qr.png", "/donate/qr-dark.png"}
LOCALIZED_ROUTES = ("/", "/privacy/", "/sponsor/", *(f"/{platform}/" for platform in PLATFORMS))
ENGLISH_ROUTES = {f"/en{route}" for route in LOCALIZED_ROUTES}


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.meta = {}
        self.canonicals = []
        self.alternates = {}
        self.links = []
        self.feeds = []
        self.language_links = set()
        self.ids = set()
        self.h1 = 0
        self.titles = []
        self.schemas = []
        self.lang = None
        self.capture = None
        self.buffer = ""
        self.feed(path.read_text())

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.add(attrs["id"])
        if tag == "link" and attrs.get("type") == "application/feed+json":
            self.feeds.append(attrs["href"])
        if tag == "html":
            self.lang = attrs.get("lang")
        if tag == "h1":
            self.h1 += 1
        if tag == "meta":
            key = attrs.get("name", attrs.get("property"))
            if key:
                assert key not in self.meta, f"Duplicate meta {key}: {self.path}"
                self.meta[key] = attrs.get("content", "")
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonicals.append(attrs.get("href"))
        if tag == "link" and attrs.get("rel") == "alternate" and attrs.get("hreflang"):
            language = attrs["hreflang"]
            assert language not in self.alternates, f"Duplicate alternate {language}: {self.path}"
            self.alternates[language] = attrs.get("href")
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"])
            if attrs.get("hreflang") == attrs.get("lang") and attrs.get("lang"):
                self.language_links.add((attrs["lang"], attrs["href"]))
        if tag == "title" or (tag == "script" and attrs.get("type") == "application/ld+json"):
            self.capture = tag
            self.buffer = ""

    def handle_data(self, data):
        if self.capture:
            self.buffer += data

    def handle_endtag(self, tag):
        if tag == self.capture:
            if tag == "title":
                self.titles.append(self.buffer)
            else:
                self.schemas.extend(json.loads(self.buffer)["@graph"])
            self.capture = None


assert DIST.exists(), "Run pnpm build first"
pages = {}
for path in DIST.rglob("*.html"):
    relative = path.relative_to(DIST).as_posix()
    route = "/" + relative.removesuffix("index.html") if relative.endswith("index.html") else "/" + relative
    pages[route] = Page(path)

# Use source keys rather than assuming translated slugs match or trusting the generated HTML.
posts = json.loads(subprocess.check_output(
    ["node", "--input-type=module", "-e",
     "import {readPosts} from './scripts/blog.mjs'; console.log(JSON.stringify(readPosts('src/content/blog')))"],
    cwd=ROOT,
))
def iso_date(milliseconds):
    value = datetime.fromtimestamp(milliseconds / 1000, timezone.utc)
    return value.isoformat(timespec="milliseconds").replace("+00:00", "Z")


pairs = {route: f"/en{route}" for route in LOCALIZED_ROUTES}
blog_routes = {}
for locale, home in (("vi", "/blog/"), ("en", "/en/blog/")):
    published = sorted(
        (p for p in posts if p["locale"] == locale and not p["draft"]),
        key=lambda p: (-p["date"], p["key"]),
    )
    articles = {p["key"]: home + p["slug"] + "/" for p in published}
    blog_routes[locale] = articles
    expected = set(articles.values())
    if articles or locale == "vi":
        expected.add(home)
    assert {route for route in pages if route.startswith(home)} == expected, home
    feed_path = DIST / home.strip("/") / "feed.json"
    assert feed_path.exists() == bool(expected), home
    if expected:
        feed = json.loads(feed_path.read_text())
        assert feed["language"] == locale and feed["feed_url"] == SITE + home + "feed.json"
        assert feed["home_page_url"] == SITE + home
        assert pages[home].feeds == [home + "feed.json"]
        assert len(feed["items"]) == len(articles)
        for post, item in zip(published, feed["items"]):
            route = articles[post["key"]]
            assert item["id"] == post["slug"] and item["url"] == SITE + route, f"Feed order or ID: {route}"
            assert item["title"] == post["title"] and item["summary"] == post["description"], route
            assert item["tags"] == post["tags"], route
            assert item["date_published"] == iso_date(post["date"]), route
            if "updated" in post:
                assert item["date_modified"] == iso_date(post["updated"]), route
            else:
                assert "date_modified" not in item, route
        cards = [href for href in pages[home].links if href in expected and href != home]
        assert cards == list(articles.values()), f"Blog list order: {home}"
        assert any(node["@type"] == "CollectionPage" for node in pages[home].schemas)
if blog_routes["en"]:
    pairs["/blog/"] = "/en/blog/"
    pairs.update({blog_routes["vi"][key]: url for key, url in blog_routes["en"].items()})
ENGLISH_ROUTES = set(pairs.values())
assert {route for route in pages if route.startswith("/en/")} == ENGLISH_ROUTES
assert ("/en/blog/" if blog_routes["en"] else "/blog/") in pages["/en/"].links
assert pages["/en/"].feeds == (["/en/blog/feed.json"] if blog_routes["en"] else [])

index = ET.parse(DIST / "sitemap-index.xml")
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
sitemap_urls = set()
for loc in index.findall(".//s:loc", ns):
    tree = ET.parse(DIST / urlsplit(loc.text).path.lstrip("/"))
    sitemap_urls.update(item.text for item in tree.findall(".//s:loc", ns))

titles = set()
for route, page in pages.items():
    language = "en" if route in ENGLISH_ROUTES else "vi"
    assert page.lang == language, f"Wrong document language: {route}"
    assert page.meta["og:locale"] == ("en_US" if language == "en" else "vi_VN"), route
    assert page.h1 == 1, f"Expected one h1: {route}"
    assert len(page.titles) == 1 and page.titles[0], f"Missing/duplicate title: {route}"
    assert page.titles[0] not in titles, f"Duplicate title across pages: {route}"
    titles.add(page.titles[0])
    assert page.meta.get("description"), f"Missing description: {route}"
    if route not in pairs and route not in ENGLISH_ROUTES:
        assert not page.alternates, f"Unexpected language alternates: {route}"
    if route == "/404.html":
        assert "noindex" in page.meta["robots"]
        assert not page.canonicals
        assert SITE + route not in sitemap_urls
        continue
    expected = SITE + route
    assert page.canonicals == [expected], f"Canonical mismatch: {route} {page.canonicals}"
    assert expected in sitemap_urls, f"Not in sitemap: {route}"
    assert "noindex" not in page.meta["robots"], f"Accidental noindex: {route}"
    assert page.meta["og:url"] == expected
    assert page.meta["og:title"] == page.titles[0]
    assert page.meta["twitter:card"] == "summary_large_image"
    assert page.meta.get("og:image:alt") and page.meta.get("twitter:image:alt")
    image = urlsplit(page.meta["og:image"])
    if image.netloc == "funput.app":
        assert (DIST / image.path.lstrip("/")).is_file(), f"Missing OG image: {route}"
    webpage = next(node for node in page.schemas if node["@type"] in ("WebPage", "CollectionPage"))
    assert webpage["@id"] == f"{expected}#webpage" and webpage["url"] == expected, route
    assert webpage["inLanguage"] == language, route
    assert webpage["description"] == page.meta["description"], route
    if (route in LOCALIZED_ROUTES or route in ENGLISH_ROUTES) and "/blog/" not in route:
        assert webpage["name"] == page.titles[0], route
    privacy = "/en/privacy/" if language == "en" else "/privacy/"
    assert privacy in page.links, f"Missing localized privacy link: {route}"
    sponsor = "/en/sponsor/" if language == "en" else "/sponsor/"
    assert sponsor in page.links, f"Missing localized sponsor link: {route}"
    if route == sponsor:
        assert "https://github.com/sponsors/Funput" in page.links
        assert SPONSOR_IMAGES.issubset(page.links), route
    for href in page.links:
        url = urlsplit(href)
        if url.scheme in ("mailto", "tel") or (url.netloc and url.netloc != "funput.app"):
            continue
        target = url.path or route
        # Public navigation uses root-relative paths.
        assert target.startswith("/"), f"Unexpected relative link: {route} {href}"
        if target in SPONSOR_IMAGES or target in {f"/brand/screenshots/{name}.png" for name in PLATFORMS} or (
            target.startswith("/blog/") and target.endswith(".webp")
        ):
            assert (DIST / target.lstrip("/")).is_file(), f"Missing asset: {route} -> {href}"
            continue
        target = target if target in pages else target.rstrip("/") + "/"
        assert target in pages, f"Broken internal link: {route} -> {href}"
        if route.startswith(("/blog/", "/en/blog/")) and target.startswith(("/blog/", "/en/blog/")):
            assert pages[target].lang == language or (pages[target].lang, href) in page.language_links, (
                f"Wrong blog language: {route} -> {href}"
            )
        if url.fragment:
            assert unquote(url.fragment) in pages[target].ids, f"Broken anchor: {route} -> {href}"

# The language switch and search alternates must point to the matching page in each language.
for vi_route, en_route in pairs.items():
    vi_page, en_page = pages[vi_route], pages[en_route]
    alternates = {"vi": SITE + vi_route, "en": SITE + en_route, "x-default": SITE + vi_route}
    assert vi_page.alternates == en_page.alternates == alternates, vi_route
    assert vi_page.meta["og:locale:alternate"] == "en_US", vi_route
    assert en_page.meta["og:locale:alternate"] == "vi_VN", en_route
    if vi_route in LOCALIZED_ROUTES:
        assert vi_page.meta["description"] != en_page.meta["description"], en_route
    assert ("en", en_route) in vi_page.language_links, vi_route
    assert ("vi", vi_route) in en_page.language_links, en_route

for home in ("/", "/en/"):
    assert {"experience", "platforms"} <= pages[home].ids, home
    for platform in PLATFORMS:
        assert f"{home}{platform}/" in pages[home].links, home

llms = (DIST / "llms.txt").read_text()
for route in ("/sponsor/", "/en/sponsor/"):
    assert f"]({SITE}{route})" in llms, f"Sponsor page missing from llms.txt: {route}"

# Check the full set, including stale links and duplicates. The index is not an article.
blog_sections = {"vi": "## Blog in Vietnamese", "en": "## Blog in English"}
listed = set()
section = None
english_entries = {
    SITE + blog_routes["en"][post["key"]]: post
    for post in posts if post["locale"] == "en" and not post["draft"]
}
for line in llms.splitlines():
    if line.startswith("## "):
        section = line.strip()
    for url in re.findall(r"https://funput[.]app/(?:en/)?blog/[^)\s]*", line):
        locale = "en" if url.startswith(SITE + "/en/") else "vi"
        assert section == blog_sections[locale], f"Wrong llms.txt section: {url}"
        assert url not in listed, f"Duplicate llms.txt entry: {url}"
        assert re.fullmatch(r"- \[.+\]\(" + re.escape(url) + r"\): \S.*", line), f"Incomplete llms.txt entry: {url}"
        assert url[len(SITE):] in pages, f"Stale llms.txt entry: {url}"
        if url in english_entries:
            post = english_entries[url]
            assert line == f"- [{post['title']}]({url}): {post['description']}", f"Stale llms.txt copy: {url}"
        listed.add(url)

# Published articles must be discoverable and have complete article metadata.
for route, page in pages.items():
    home = "/en/blog/" if route.startswith("/en/") else "/blog/"
    if route.startswith(home) and route != home:
        article = next(node for node in page.schemas if node["@type"] == "BlogPosting")
        assert article["mainEntityOfPage"]["@id"] == SITE + route + "#webpage"
        assert article["datePublished"] == page.meta["article:published_time"]
        assert article["headline"] and article["author"]["name"] == "Funput"
        assert page.meta["og:type"] == "article"
        assert page.meta["og:description"] == page.meta["description"], route
        assert article["inLanguage"] == page.lang
        breadcrumb = next(node for node in page.schemas if node["@type"] == "BreadcrumbList")
        assert breadcrumb["itemListElement"][1]["item"] == SITE + home
        assert route in pages[home].links
        assert SITE + route in listed, f"Blog post missing from llms.txt: {route}"

assert sitemap_urls == {SITE + route for route in pages if route != "/404.html"}
robots = (DIST / "robots.txt").read_text()
assert "User-agent: *\nAllow: /" in robots
assert f"Sitemap: {SITE}/sitemap-index.xml" in robots
assert "Disallow: /" not in robots
stores = {"ios": "https://apps.apple.com/vn/app/id6788829996", "android": "https://play.google.com/store/apps/details?id=app.funput.funput"}
for platform, store in stores.items():
    page = pages[f"/{platform}/"]
    app = next(node for node in page.schemas if node["@type"] == "MobileApplication")
    assert app["downloadUrl"] == app["installUrl"] == store
    assert app["offers"]["url"] == store
    assert store in page.links
    assert store in pages["/en/"].links
    assert app["@id"] == f"{SITE}/{platform}/#app"
    home_app = next(node for node in pages["/"].schemas if node.get("@id") == app["@id"])
    assert home_app == app, f"App identity differs across pages: {platform}"
    assert f"/{platform}/" in pages["/"].links
    assert f"{SITE}/{platform}/" in (DIST / "llms.txt").read_text()
windows_store = "https://apps.microsoft.com/store/detail/9NR3WL5PD4ZS"
windows_page = pages["/windows/"]
windows_app = next(node for node in windows_page.schemas if node.get("@id") == f"{SITE}/windows/#app")
assert windows_app["downloadUrl"] == windows_app["installUrl"] == windows_store
assert windows_app["offers"]["url"] == windows_store
assert windows_app["identifier"] == "9NR3WL5PD4ZS"
assert windows_store in windows_app["sameAs"]
assert "Microsoft Store" in windows_page.meta["description"]
for route in ("/", "/en/", "/windows/", "/en/windows/", "/blog/cai-funput-windows-10-11/", "/blog/funput-la-gi/"):
    assert windows_store in pages[route].links, f"Missing Microsoft Store link: {route}"
assert windows_store in (DIST / "llms.txt").read_text()
for platform in PLATFORMS:
    page = pages[f"/{platform}/"]
    app_id = f"{SITE}/{platform}/#app"
    app = next(node for node in page.schemas if node.get("@id") == app_id)
    assert app == next(node for node in pages["/"].schemas if node.get("@id") == app_id)
    webpage = next(node for node in page.schemas if node["@type"] == "WebPage")
    assert webpage["mainEntity"]["@id"] == app_id
    assert app["url"] == SITE + f"/{platform}/"
    assert (DIST / urlsplit(app["screenshot"]).path.lstrip("/")).is_file()
    assert f"/{platform}/" in pages["/"].links
    assert f"{SITE}/{platform}/" in (DIST / "llms.txt").read_text()
    english_route = f"/en/{platform}/"
    english_page = pages[english_route]
    english_app = next(node for node in english_page.schemas if node.get("@id") == app_id)
    assert english_app == app == next(node for node in pages["/en/"].schemas if node.get("@id") == app_id)
    english_webpage = next(node for node in english_page.schemas if node["@type"] == "WebPage")
    assert english_webpage["mainEntity"]["@id"] == app_id
    breadcrumb = next(node for node in english_page.schemas if node["@type"] == "BreadcrumbList")
    assert [item["item"] for item in breadcrumb["itemListElement"]] == [SITE + "/en/", SITE + english_route]
    assert "/en/#platforms" in english_page.links, english_route
    for other in PLATFORMS:
        if other != platform:
            assert f"/{other}/" in page.links
            assert f"/en/{other}/" in english_page.links, english_route
    if platform not in stores:
        assert app["@type"] == "SoftwareApplication"
        assert app["softwareRequirements"] and app["operatingSystem"]
        assert app["installUrl"] in page.links
        assert app["downloadUrl"] in page.links
        assert app["offers"]["price"] == "0"
    else:
        assert stores[platform] in english_page.links, english_route
for home in ("/", "/en/"):
    assert len({pages[f"{home}{platform}/"].meta["description"] for platform in PLATFORMS}) == len(PLATFORMS)
    assert pages[f"{home}ios/"].meta["apple-itunes-app"] == "app-id=6788829996"
assert "https://docs.funput.app/en/docs/install/linux/" in pages["/en/linux/"].links
assert not any(node["@type"] == "FAQPage" for page in pages.values() for node in page.schemas)
assert not any("design-verification" in url for url in sitemap_urls)
print(f"SEO OK: {len(pages)} HTML pages, {len(sitemap_urls)} sitemap URLs; canonical, language alternates, metadata, JSON-LD, internal links, app stores and robots verified.")
