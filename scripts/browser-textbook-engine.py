"""Verify the shared engine, source answer hiding and persisted state."""
import subprocess,time,urllib.request
from playwright.sync_api import sync_playwright,expect
port=8766
base=f"http://127.0.0.1:{port}/textbook"
server=subprocess.Popen(["python","-m","http.server",str(port),"--bind","127.0.0.1","--directory","dist"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
    for _ in range(50):
        try:
            urllib.request.urlopen(base+"/index.html",timeout=1).close()
            break
        except Exception:
            time.sleep(.1)
    else:
        raise RuntimeError("Server unavailable")
    with sync_playwright() as pw:
        browser=pw.chromium.launch(args=["--disable-dev-shm-usage"])
        page=browser.new_page(viewport={"width":360,"height":800},is_mobile=True,has_touch=True)
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        page.goto(base+"/course/A1/A1-V001-1.html")
        expect(page.locator("#learning-engine")).to_be_visible()
        expect(page.locator("#engine-original")).to_be_hidden()
        expect(page.locator("#engine-title")).to_have_text("Первые слова: я, ты, он, она")
        expect(page.locator("#learning-engine audio")).to_have_count(0)
        expect(page.locator("#learning-engine")).to_contain_text("8 слов для знакомства")
        data=page.locator("#learning-data").text_content()
        import json
        lesson=json.loads(data)
        assert lesson["template"]=="vocabulary"
        assert lesson["lexical"]==8
        while page.locator("#engine-answer").count()==0:
            if page.locator(".word-card").count():
                expect(page.locator(".example-translation")).to_be_visible()
            if page.locator("#learning-engine audio").count():
                expect(page.locator(".listen-word-list>div")).to_have_count(8)
            page.locator("#engine-next").click()
        expect(page.locator("#engine-next")).to_be_disabled()
        page.locator("#engine-value").fill("wrong")
        page.locator("#engine-answer button").click()
        expect(page.locator(".feedback.bad")).to_be_visible()
        page.locator("#engine-value").fill("student")
        page.locator("#engine-answer button").click()
        expect(page.locator(".feedback.good")).to_be_visible()
        page.locator("#engine-next").click()
        page.reload()
        expect(page.locator("#engine-answer")).to_be_visible()
        expect(page.locator("#engine-value")).to_have_value("")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        for id,template in [("A1-002","grammar"),("A1-G001","practice"),("A1-DIALOG-003","speaking"),("A1-WRITE-003","writing"),("A1-SOUND-001","pronunciation"),("A1-R01","integrated"),("A1-RD02-1","reading"),("A1-L02-1","listening"),("A1-REVIEW-015","review"),("A1-C01","assessment"),("A1-FINAL-A","assessment")]:
            page.goto(base+"/course/A1/"+id+".html")
            expect(page.locator("#learning-engine")).to_be_visible()
            x=json.loads(page.locator("#learning-data").text_content())
            assert x["template"]==template,(id,x["template"])
            assert x["steps"],id
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"),id
            while page.locator("#engine-next").count() and not page.locator("#engine-answer").count() and not page.locator("#quiz-form").count():
                if page.locator("#engine-draft").count():
                    page.locator("#engine-draft").fill("Test response")
                    page.reload()
                    expect(page.locator("#engine-draft")).to_have_value("Test response")
                    break
                page.locator("#engine-next").click()
        page.goto(base+"/course/A1/A1-SOUND-001.html")
        while page.locator("#quiz-form").count()==0:
            page.locator("#engine-next").click()
        expect(page.locator("#quiz-audio")).to_be_visible()
        assert page.locator("#quiz-form select").count()==8
        for n,value in enumerate(["cat","cup","hut","bag","cut","cap","hat","bug"]):
            page.locator("#quiz-"+str(n)).select_option(value)
        expect(page.locator("#quiz-form button")).to_be_disabled()
        page.locator("#quiz-audio").evaluate("a => { a.playbackRate = 4; return a.play(); }")
        expect(page.locator("#quiz-form button")).to_be_enabled(timeout=20000)
        page.locator("#quiz-form button").click()
        expect(page.locator(".feedback[role=status]")).to_contain_text("8 / 8")
        page.reload()
        expect(page.locator(".feedback[role=status]")).to_contain_text("8 / 8")
        page.goto(base+"/review.html")
        page.evaluate("""() => localStorage.setItem('english-mission:textbook:review-items:v1',JSON.stringify({'A1-V001-1:0':{lessonId:'A1-V001-1',index:0,prompt:'ручка',answers:['pen'],why:'a pen',stage:0,due:Date.now()-1000}}))""")
        page.reload()
        expect(page.locator("#review-value")).to_be_visible()
        page.locator("#review-value").fill("pen")
        page.locator("#review-form button").click()
        expect(page.locator(".feedback.good")).to_be_visible()
        page.locator("#review-next").click()
        expect(page.locator("#review-app")).to_contain_text("Сегодня нет заданий")
        assert page.evaluate("""() => JSON.parse(localStorage.getItem('english-mission:textbook:review-items:v1'))['A1-V001-1:0'].stage""")==1
        assert not errors,errors
        browser.close()
        print("Shared engine tested across vocabulary, grammar, practice, dialogue, writing, phonetics, integrated work, reading, listening, review and assessment")
finally:
    server.terminate()
    server.wait(timeout=10)
