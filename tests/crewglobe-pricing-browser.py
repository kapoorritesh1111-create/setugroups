"""Run against a local production build:
npm run build && npm start -- --port 3233
python tests/crewglobe-pricing-browser.py
Requires Python Playwright with Chromium installed (or CHROMIUM_PATH).
The other-origin form is a test document; no request data is submitted.
"""
import os
import urllib.request
import urllib.error
import urllib.parse
from playwright.sync_api import sync_playwright

BASE = os.environ.get("CREWGLOBE_TEST_BASE", "http://127.0.0.1:3233")
FORM = "https://app.crewglobe.ge/work-request"
MARKETING_HOST = "crewglobe.ge"
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None
opener=urllib.request.build_opener(NoRedirect())

with sync_playwright() as p:
    options = {"headless": True, "args": ["--disable-dev-shm-usage"]}
    if os.environ.get("CHROMIUM_PATH"):
        options["executable_path"] = os.environ["CHROMIUM_PATH"]
    browser = p.chromium.launch(**options)
    for locale in ("en", "ka", "hi", "ru"):
        page = browser.new_page(viewport={"width": 390, "height": 844})
        def relay(route):
            parsed = urllib.parse.urlsplit(route.request.url)
            if route.request.url == FORM and route.request.is_navigation_request():
                assert route.request.method == "GET"
                return route.fulfill(status=200, content_type="text/html", body="<h1>Test application form</h1>")
            if parsed.hostname != MARKETING_HOST:
                return route.abort()
            suffix = parsed.path + ("?" + parsed.query if parsed.query else "")
            headers = {k:v for k,v in route.request.headers.items() if k.lower() not in ("host","accept-encoding")}
            headers["Host"] = MARKETING_HOST
            try:
                response=opener.open(urllib.request.Request(BASE+suffix, headers=headers), timeout=20)
            except urllib.error.HTTPError as error:
                response=error
            with response:
                headers = {k:v for k,v in response.headers.items() if k.lower() not in ("transfer-encoding","connection","content-length")}
                route.fulfill(status=response.status, headers=headers, body=response.read())
        page.route("**/*", relay)
        page.goto(f"http://{MARKETING_HOST}/{locale}/pricing", wait_until="networkidle")
        market = page.locator("#billing-market")
        prices = page.locator('[aria-live="polite"]')
        assert market.input_value() == "ge"
        market.select_option("eu")
        assert page.url.endswith("?market=eu")
        page.locator('main a[href="'+FORM+'"]').nth(1).click()
        page.wait_for_url(FORM)
        page.go_back(wait_until="networkidle")
        assert market.input_value() == "eu"
        assert prices.get_by_text("€3", exact=True).is_visible()
        assert prices.get_by_text("€4", exact=True).is_visible()
        page.reload(wait_until="networkidle")
        assert market.input_value() == "eu"
        assert prices.get_by_text("€3", exact=True).is_visible()
        # Unknown market cannot be used for a price.
        page.goto(f"http://{MARKETING_HOST}/{locale}/pricing?market=unknown", wait_until="networkidle")
        assert market.input_value() == "ge"
        assert prices.get_by_text("GEL 9", exact=True).is_visible()
        page.close()
        print(f"PASS {locale}: apply/Back, reload, invalid market", flush=True)
    browser.close()
