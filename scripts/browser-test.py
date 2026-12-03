"""Run against the built app with Python Playwright and Chromium."""
import json
import os
import re
import subprocess
from collections import Counter
from playwright.sync_api import sync_playwright, expect

content = json.loads(subprocess.check_output([
    "node", "--input-type=module", "-e",
    "import { missions, welcomeCheckpoints } from './public/content.js'; console.log(JSON.stringify({missions, welcomeCheckpoints}))"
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
    page.get_by_role("link", name="Check-in", exact=True).click()
    page.get_by_role("button", name="Arrivals").click()
    expect(page.locator("#feedback")).to_contain_text("Попробуйте ещё раз")
    def answer(step, wrong=False):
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
            return
        if step_type == "choice":
            page.get_by_role("button", name=(step["options"][0] if wrong else step["answers"][0]), exact=True).click()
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
            page.locator("#answer").fill(step["answers"][-1] if step["id"] == "b03-t07" else step["answers"][0])
            page.locator("#check").click()
        if step["id"] == "b03-recap":
            expect(page.locator(".ticket")).to_contain_text("C8")
            expect(page.locator(".ticket")).to_contain_text("12C")
        if step["id"] == "tr07-m05":
            expect(page.locator(".ticket")).to_contain_text("16:15")
        if step_type == "document":
            expect(page.locator(".ticket")).to_contain_text("EM204")
        if step.get("assessment"):
            expect(page.locator("#feedback")).to_contain_text("Ответ сохранён")
            expect(page.locator("#reveal-audio")).to_have_count(0)
        page.locator("#continue").click()

    checks = {exam["after"]: exam for exam in content["welcomeCheckpoints"]}
    for index, mission in enumerate(content["missions"]):
        for stage in mission["stages"]:
            for step in stage["steps"]:
                answer(step)
        expect(page.get_by_text("Этап завершён", exact=True)).to_be_visible()
        exam = checks.get(mission["id"])
        if exam:
            page.get_by_role("link", name=exam["title"], exact=True).click()
            for step in exam["variants"][0]["stages"][0]["steps"]:
                answer(step, wrong=step["id"] in exam["variants"][0]["key"])
            expect(page.get_by_text("Нужна ещё одна попытка")).to_be_visible()
            expect(page.get_by_text("Перед новой попыткой")).to_be_visible()
            page.reload()
            page.get_by_role("button", name="Начать другой вариант").click()
            for step in exam["variants"][1]["stages"][0]["steps"]:
                answer(step)
            expect(page.get_by_text("Этап завершён", exact=True)).to_be_visible()
        if index+1 < len(content["missions"]):
            page.get_by_role("link", name=content["missions"][index+1]["title"], exact=True).click()
        if mission["id"] == "check-in":
            context.set_offline(True)
            page.reload()
            response = page.evaluate("""async () => {
                const audio = new Audio('./audio/b03-02.mp3');
                await audio.play(); audio.pause();
                const bytes = await fetch('./audio/cp08-bus-b.mp3', {headers:{Range:'bytes=0-63'}});
                return [audio.readyState,bytes.status,(await bytes.arrayBuffer()).byteLength];
            }""")
            assert response[0] >= 2 and response[1:] == [206, 64], response
    page.get_by_role("link", name="Открыть English Passport").click()
    expect(page.get_by_text("Перенос подтверждён").first).to_be_visible()
    expect(page.get_by_text("TRAVEL TICKET")).to_be_visible()
    expect(page.get_by_text("Изменение посадки EM204: выход C8, 15:10.")).to_be_visible()
    saved = page.evaluate("JSON.parse(localStorage.getItem('english-mission-v1'))")
    assert len([m for m in saved["missions"].values() if m["done"]]) == 10
    assert "b03-r01" in saved["review"]
    page.evaluate("location.hash = 'review/b03-r01'")
    expect(page.get_by_role("heading", name="Ряд в кинотеатре")).to_be_visible()
    page.locator("#answer").fill("Could you tell me where row five is?")
    page.locator("#check").click()
    page.locator("#continue").click()
    assert page.evaluate("JSON.parse(localStorage.getItem('english-mission-v1')).review['b03-r01'].level") == 1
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
    page.locator("#word-filter").fill("aisle seat")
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
    desktop.add_init_script("""localStorage.setItem('english-mission-v1', JSON.stringify({
        version:1, missions:{'check-in':{index:18,done:true},gate:{index:19,done:true}},
        pass:{flight:'EM204',city:'London',gate:'A6',time:'14:30',seat:'12C'},
        results:{'ci-arrival':{independent:true,correct:true}}, review:{'ci-arrival':{level:2,due:123}}
    }));""")
    desktop.goto(base_url, wait_until="networkidle")
    desktop.get_by_role("link", name="Начать путешествие").click()
    expect(desktop.get_by_role("heading", name="Перед посадкой")).to_be_visible()
    saved = desktop.evaluate("JSON.parse(localStorage.getItem('english-mission-v1'))")
    assert saved["review"]["ci-arrival"]["level"] == 2 and saved["pass"]["gate"] == "A6"
    assert saved["missions"]["gate"]["done"]
    desktop.evaluate("location.hash = 'lesson/hotel-check-in'")
    expect(desktop.get_by_text("Сначала завершите предыдущий этап.")).to_be_visible()
    desktop.evaluate("location.hash = 'home'")
    assert desktop.evaluate("document.documentElement.scrollWidth <= innerWidth")
    if os.environ.get("MISSION_SCREENSHOT"):
        desktop.screenshot(path=os.environ["MISSION_SCREENSHOT"], full_page=True)
    browser.close()
print(f"Completed {sum(counts.values())} steps across {len(counts)} types; offline reload, audio, mobile and desktop verified.")
