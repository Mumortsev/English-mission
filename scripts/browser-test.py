"""Run against the built app with Python Playwright and Chromium."""
import json
import os
import re
import subprocess
from collections import Counter
from playwright.sync_api import sync_playwright, expect

content = json.loads(subprocess.check_output([
    "node", "--input-type=module", "-e",
    "import { missions } from './public/content.js'; console.log(JSON.stringify(missions))"
], text=True))
base_url = os.environ.get("MISSION_URL", "http://127.0.0.1:3000")
counts = Counter()
with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.environ.get("CHROMIUM_PATH", "/usr/bin/chromium"),
        args=["--disable-dev-shm-usage", "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"],
    )
    context = browser.new_context(viewport={"width": 390, "height": 844},
                                  reduced_motion="reduce", permissions=["microphone"])
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(base_url, wait_until="networkidle")
    expect(page.get_by_role("heading", name="Ваш английский. Ваше путешествие.")).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.wait_for_function("navigator.serviceWorker.controller !== null")
    page.locator("#menu").click()
    page.get_by_role("link", name="Карта путешествия").click()
    expect(page.locator(".chapter")).to_have_count(6)
    page.get_by_role("link", name="Check-in").click()
    page.get_by_role("button", name="Arrivals").click()
    expect(page.locator("#feedback")).to_contain_text("Попробуйте ещё раз")
    for mission in content:
        for stage in mission["stages"]:
            for step in stage["steps"]:
                expect(page.get_by_role("heading", name=step["title"], exact=True)).to_be_visible()
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
                step_type = step["type"]
                counts[step_type] += 1
                if step["id"] == "ci-listen":
                    page.locator("#play-all").click()
                    expect(page.get_by_role("button", name="Включить весь диалог")).to_be_visible()
                if step["id"] == "ci-negative":
                    page.reload()
                    expect(page.get_by_role("heading", name=step["title"])).to_be_visible()
                if step_type == "document" and step["kind"] == "issue":
                    page.get_by_role("button", name="Взять талон").click()
                    continue
                if step_type == "choice":
                    page.get_by_role("button", name=step["answers"][0], exact=True).click()
                elif step_type == "board":
                    page.locator(f'[data-gate-row="{step["target"]}"]').click()
                elif step_type == "route":
                    page.locator("[data-audio]").click()
                    for move in step["path"]:
                        page.locator(f'[data-move="{move}"]').click()
                elif step_type == "build":
                    tokens = step["tokens"]
                    for word in re.sub(r"[^a-zA-Z0-9' -]", "", step["answers"][0]).split():
                        index = next(i for i, t in enumerate(tokens) if t.lower() == word.lower())
                        page.locator(f'[data-token="{index}"]').click()
                    page.locator("#check").click()
                elif step_type == "match":
                    for i, pair in enumerate(step["pairs"]):
                        page.locator("[data-match]").nth(i).select_option(pair["en"])
                    page.locator("#check").click()
                elif step_type not in {"scene", "vocab", "document"}:
                    if step["id"] == "ci-voice":
                        page.locator("#record").click()
                        expect(page.locator("#record")).to_have_text("Остановить запись")
                        page.wait_for_timeout(250)
                        page.locator("#record").click()
                        expect(page.locator("#voice-playback audio")).to_be_visible()
                    page.locator("#answer").fill(step["answers"][0])
                    page.locator("#check").click()
                if step_type == "document":
                    expect(page.locator(".ticket")).to_contain_text("EM204")
                page.locator("#continue").click()
        expect(page.get_by_text("Миссия завершена", exact=True)).to_be_visible()
        if mission["id"] == "check-in":
            page.get_by_role("link", name="Find Your Gate").click()
            context.set_offline(True)
            page.reload()
            response = page.evaluate("""async () => {
                const audio = new Audio('./audio/gateAnnouncement.mp3');
                await audio.play(); audio.pause();
                const bytes = await fetch('./audio/gateAnnouncement.mp3', {headers:{Range:'bytes=0-63'}});
                return [audio.readyState,bytes.status,(await bytes.arrayBuffer()).byteLength];
            }""")
            assert response[0] >= 2 and response[1:] == [206, 64], response
    page.get_by_role("link", name="Открыть English Passport").click()
    expect(page.get_by_text("Применён в новой ситуации").first).to_be_visible()
    for path,heading in [
        ("words","Дорожные выражения"),("settings","Настройки"),("errors","Мои ошибки"),
        ("ai","Mission AI"),("review","Повторение"),("diagnostic","Входная диагностика"),
    ]:
        page.evaluate("(route) => location.hash = route", path)
        expect(page.get_by_role("heading", name=heading, exact=True)).to_be_visible()
    for answer in [0, 1, 2, 1]:
        page.locator(f'[data-diag="{answer}"]').click()
    expect(page.get_by_role("heading", name="4 из 4")).to_be_visible()
    page.evaluate("location.hash = 'words'")
    page.locator("#word-filter").fill("aisle")
    expect(page.locator("#word-results article")).to_have_count(1)
    page.evaluate("location.hash = 'errors'")
    page.get_by_role("link", name="Потренировать").first.click()
    page.get_by_role("button", name="Check-in", exact=True).click()
    page.locator("#continue").click()
    page.evaluate("location.hash = 'ai'")
    page.get_by_role("button", name="Как спросить, где выход?", exact=True).click()
    expect(page.locator("#mentor-history")).to_contain_text("where is gate B12?")
    page.evaluate("location.hash = 'settings'")
    page.locator("#test").check()
    page.evaluate("location.hash = 'lesson/gate/0'")
    expect(page.locator(".stage-nav a")).to_have_count(7)
    page.locator(".stage-nav a").nth(5).click()
    expect(page.get_by_role("heading", name="Ещё одно изменение")).to_be_visible()
    page.evaluate("location.hash = 'settings'")
    page.once("dialog", lambda dialog: dialog.accept())
    page.locator("#reset").click()
    expect(page.get_by_role("link", name="Начать путешествие")).to_be_visible()
    assert not errors, errors
    desktop = browser.new_page(viewport={"width": 1440, "height": 980})
    desktop.goto(base_url, wait_until="networkidle")
    assert desktop.evaluate("document.documentElement.scrollWidth <= innerWidth")
    if os.environ.get("MISSION_SCREENSHOT"):
        desktop.screenshot(path=os.environ["MISSION_SCREENSHOT"], full_page=True)
    browser.close()
print(f"Completed {sum(counts.values())} steps across {len(counts)} types; offline reload, audio, mobile and desktop verified.")
