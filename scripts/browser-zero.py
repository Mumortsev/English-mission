"""Verify Mission Zero and saved-profile routing with Chromium."""
import json
import os
import re
import subprocess
from playwright.sync_api import sync_playwright, expect

content = json.loads(subprocess.check_output([
    "node", "--input-type=module", "-e",
    "import { zeroLessons,zeroDiagnostic,zeroExtra } from './public/lessons/zero.js';"
    "console.log(JSON.stringify({zeroLessons,zeroDiagnostic,zeroExtra}))",
], text=True))
base_url = os.environ.get("MISSION_URL", "http://127.0.0.1:3000")
profile = "JSON.parse(localStorage.getItem('english-mission-v1'))"


def answer(page, step, response=None):
    kind = step["type"]
    if step.get("audio") and not step.get("zeroDiagnostic") and kind != "speak":
        page.locator("[data-audio]").click()
        page.wait_for_timeout(350)
    if kind == "choice":
        page.get_by_role("button", name=response or step["answers"][0], exact=True).click()
    elif kind == "build":
        for word in re.sub(r"[^a-zA-Z0-9' -]", "", step["answers"][0]).split():
            i = next(i for i, t in enumerate(step["tokens"]) if t.lower() == word.lower())
            page.locator(f'[data-token="{i}"]').click()
        page.locator("#check").click()
    elif kind == "match":
        for i, pair in enumerate(step["pairs"]):
            page.locator("[data-match]").nth(i).select_option(pair["en"])
        page.locator("#check").click()
    elif kind == "speak":
        page.locator("#skip-speech").click()
        return
    elif kind not in {"scene", "vocab"}:
        page.locator("#answer").fill(response or step["answers"][0])
        page.locator("#check").click()
    if not step.get("zeroDiagnostic") and response is None:
        page.locator("#continue").click()


def start(browser):
    context = browser.new_context(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    page = context.new_page()
    page.goto(base_url, wait_until="networkidle")
    expect(page.get_by_role("heading", name="Mission Zero")).to_be_visible()
    page.wait_for_function("navigator.serviceWorker.controller !== null")
    return context, page


def expect_question(page, step):
    expect(page.locator(".lesson-panel h1")).to_have_text(step["title"])
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")


with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.environ.get("CHROMIUM_PATH", "/usr/bin/chromium"),
        args=["--disable-dev-shm-usage"],
    )

    context, page = start(browser)
    page.get_by_role("button", name="Пропустить и начать Welcome").click()
    expect(page.get_by_role("heading", name="Ваш рейс в Лондон")).to_be_visible()
    page.goto(base_url)
    expect(page.get_by_role("heading", name="Ваш английский. Ваше путешествие.")).to_be_visible()
    assert page.evaluate(profile)["zero"]["status"] == "skipped"
    context.close()

    context, page = start(browser)
    page.locator("#start-zero").click()
    for step in content["zeroDiagnostic"]:
        if step["id"] != "z-d11":
            expect_question(page, step)
        if step["id"] == "z-d03":
            page.reload()
            expect_question(page, step)
            page.locator("#answer").fill("B15")
            page.locator("#check").click()
            expect(page.locator("#feedback")).to_contain_text("Сначала прослушайте")
            page.get_by_role("button", name="Звук недоступен").click()
        elif step.get("audio"):
            page.locator("[data-audio]").click()
            page.wait_for_timeout(350)
            answer(page, step)
        elif step["id"] == "z-d06":
            page.locator("#zero-skip").click()
        elif step["id"] == "z-d11":
            for extra in [content["zeroExtra"][1], content["zeroExtra"][2]]:
                expect_question(page, extra)
                if extra.get("audio"):
                    page.locator("[data-audio]").click()
                    page.wait_for_timeout(350)
                answer(page, extra)
            expect_question(page, step)
            answer(page, step)
        else:
            answer(page, step)
    expect(page.get_by_role("heading", name="Ваш план подготовки")).to_be_visible()
    expect(page.get_by_text("Рекомендован · 1 из 2 самостоятельных ответов")).to_have_count(2)
    expect(page.get_by_text("По желанию · 2 из 2 самостоятельных ответов")).to_have_count(3)
    expect(page.get_by_text("Аудирование: 2 из 2 проверенных; 1 без проверки.")).to_be_visible()
    expect(page.get_by_text("Говорение: не проверено.")).to_be_visible()
    assert page.evaluate(profile)["mistakes"] == []
    page.get_by_role("button", name="Перейти в Welcome").click()
    expect(page.get_by_role("heading", name="Ваш рейс в Лондон")).to_be_visible()
    context.close()

    context, page = start(browser)
    page.add_init_script("Object.defineProperty(navigator,'mediaDevices',{value:undefined})")
    page.locator("#start-zero").click()
    for step in content["zeroDiagnostic"]:
        expect_question(page, step)
        if step["type"] == "speak":
            page.locator("#record").click()
            expect(page.locator("#voice-status")).to_contain_text("Микрофон недоступен")
            page.locator("#skip-speech").click()
        else:
            page.locator("#zero-skip").click()
    expect(page.get_by_text("Рекомендован · 0 из 2 самостоятельных ответов")).to_have_count(5)
    assert page.evaluate(profile)["review"] == {}
    context.set_offline(True)
    page.reload()
    expect(page.get_by_role("heading", name="Ваш план подготовки")).to_be_visible()
    for lesson in content["zeroLessons"]:
        if lesson["id"] == "z1":
            page.get_by_role("link", name="К рекомендованному уроку").click()
        else:
            page.get_by_role("link", name=lesson["title"], exact=True).click()
        for stage in lesson["stages"]:
            for step in stage["steps"]:
                expect_question(page, step)
                if step["id"] == "z2-reference":
                    expect(page.get_by_role("button", name="Прослушать Z", exact=True)).to_be_visible()
                    expect(page.get_by_role("button", name="Прослушать 50", exact=True)).to_be_visible()
                    response = page.evaluate("""async () => {
                        const audio = new Audio('./audio/z-letter-z.mp3');
                        await audio.play(); audio.pause();
                        const range = await fetch('./audio/z-num-50.mp3',{headers:{Range:'bytes=0-63'}});
                        return [audio.readyState,range.status,(await range.arrayBuffer()).byteLength];
                    }""")
                    assert response[0] >= 2 and response[1:] == [206, 64], response
                if step["id"] == "z3-x2":
                    answer(page, step, response="I have three bag.")
                    expect(page.locator("#feedback")).to_contain_text("Смысл понятен. Проверьте форму")
                    page.locator("#explain").click()
                    page.locator("#guided-next").click()
                else:
                    answer(page, step)
        if lesson["id"] == "z3":
            expect(page.get_by_text("Нужна ещё одна попытка")).to_be_visible()
            page.reload()
            page.get_by_role("button", name="Начать другой вариант").click()
            for step in lesson["retry"]["steps"]:
                expect_question(page, step)
                answer(page, step)
        expect(page.get_by_text("Этап завершён", exact=True)).to_be_visible()
        page.get_by_role("link", name="К плану подготовки").click()
    expect(page.get_by_text("Проверка пройдена")).to_have_count(5)
    assert page.evaluate(profile)["review"]["z4-r1"]["level"] == 0
    page.evaluate("location.hash = 'review/z4-r1'")
    expect(page.get_by_role("heading", name="В кафе")).to_be_visible()
    page.locator("#answer").fill("Could I have a menu?")
    page.locator("#check").click()
    page.locator("#continue").click()
    assert page.evaluate(profile)["review"]["z4-r1"]["level"] == 1
    page.evaluate("location.hash = 'diagnostic'")
    page.get_by_role("button", name="Перейти в Welcome").click()
    expect(page.get_by_role("heading", name="Ваш рейс в Лондон")).to_be_visible()
    context.close()
    browser.close()

print("Mission Zero: skip, mixed results, five preparatory lessons, retry, review and offline audio verified.")
