"""Run with pip install playwright; playwright install chromium; python tests/browser_smoke.py."""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
import csv
ROOT=Path(__file__).parents[1]
server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(ROOT)))
Thread(target=server.serve_forever,daemon=True).start()
try:
    with sync_playwright() as p:
        browser=p.chromium.launch()
        page=browser.new_page(viewport={"width":1280,"height":900},accept_downloads=True)
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(f"http://127.0.0.1:{server.server_port}/")
        page.locator("#task-welcome").check()
        page.get_by_role("button",name="Reset my progress").click()
        assert page.locator("#cancel-reset").evaluate("(e)=>document.activeElement===e")
        page.get_by_role("button",name="Cancel",exact=True).click()
        assert page.locator("#task-welcome").is_checked()
        page.locator("#profile").select_option("jules")
        page.locator("#task-welcome").check()
        page.locator("#profile").select_option("alex")
        page.get_by_role("button",name="Reset my progress").click()
        page.get_by_role("button",name="Reset progress",exact=True).click()
        assert page.locator("#reset-progress").evaluate("(e)=>document.activeElement===e")
        assert not page.locator("#task-welcome").is_checked()
        page.locator("#profile").select_option("jules")
        assert page.locator("#task-welcome").is_checked()
        page.locator("#profile").select_option("alex")
        page.locator("#task-welcome").check()
        page.locator("#task-access").check()
        assert not errors, errors
        (ROOT/"artifacts").mkdir(exist_ok=True)
        page.screenshot(path=str(ROOT/"artifacts/preview.png"),full_page=True)
        browser.close()
        print("Browser smoke tests passed")
finally:
    server.shutdown()
