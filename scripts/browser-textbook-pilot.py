"""Exercise the actual generated A1-001 page at a narrow mobile viewport."""
import subprocess
import time
import urllib.request
from playwright.sync_api import sync_playwright, expect
port = 8765
base = f"http://127.0.0.1:{port}/textbook"
server = subprocess.Popen(["python", "-m", "http.server", str(port), "--bind", "127.0.0.1", "--directory", "dist"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    for _ in range(50):
        try:
            urllib.request.urlopen(base+"/index.html", timeout=1).close()
            break
        except Exception:
            time.sleep(.1)
    else:
        raise RuntimeError("Test server failed to start")
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=["--disable-dev-shm-usage"])
        context = browser.new_context(viewport={"width":360,"height":800}, is_mobile=True, has_touch=True, accept_downloads=True)
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(base+"/course/A1/A1-001.html")
        expect(page.locator("#pilot-title")).to_have_text("Представьтесь по-английски")
        expect(page.locator("#original-lesson")).to_be_hidden()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert page.locator("button[data-audio]").count()==3
        page.locator("button[data-audio]").first.click()
        expect(page.locator("button[data-audio]").first).to_contain_text("Остановить")
        page.locator("#next-step").click()
        expect(page.locator(".be-tile")).to_have_count(3)
        page.locator("#next-step").click()
        page.locator("#next-step").click()
        expect(page.locator("#next-step")).to_be_disabled()
        page.locator('[data-choice="is"]').click()
        expect(page.locator(".feedback.bad")).to_be_visible()
        expect(page.locator("#next-step")).to_be_disabled()
        page.locator('[data-choice="am"]').click()
        expect(page.locator(".feedback.good")).to_be_visible()
        page.locator("#next-step").click()
        page.reload()
        expect(page.locator(".question-text")).to_contain_text("She")
        for value in ["is","are","am","are","is"]:
            page.locator(f'[data-choice="{value}"]').click()
            expect(page.locator(".feedback.good")).to_be_visible()
            page.locator("#next-step").click()
        for value in ["My name is Alex.","We're from Poland.","He's Sam.","He is from Italy.","He is a student.","She is Lina.","She is from Poland.","She is a teacher."]:
            page.locator("#answer").fill(value)
            page.locator("#answer-form button").click()
            expect(page.locator(".feedback.good")).to_be_visible()
            page.locator("#next-step").click()
        expect(page.locator("#pilot-title")).to_have_text("Итоги занятия")
        expect(page.locator(".pilot-score strong")).to_have_text("13 / 14")
        assert page.locator("#status").input_value()=="unchecked"
        page.locator("#spoken").check()
        assert page.locator("#status").input_value()=="repeat"
        page.reload()
        expect(page.locator(".pilot-score strong")).to_have_text("13 / 14")
        expect(page.locator("#spoken")).to_be_checked()
        page.locator(".pilot-journal summary").click()
        page.locator("#note").fill("Проверка заметки")
        page.locator("a.crumb").click()
        expect(page.locator('[data-id="A1-001"] [data-status-label]')).to_have_text("Повторить")
        page.locator('[data-id="A1-001"] a').click()
        page.locator(".pilot-journal summary").click()
        expect(page.locator("#note")).to_have_value("Проверка заметки")
        assert not errors, errors
        browser.close()
        print("Interactive mobile pilot: navigation, errors, 14 tasks, scoring, audio start, notes and persistence verified")
finally:
    server.terminate()
    server.wait(timeout=10)
