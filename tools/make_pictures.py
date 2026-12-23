"""Redraws the lesson pictures in pic/ and the thumbnails in img/.

    pip install playwright && playwright install chromium
    python tools/make_pictures.py            # everything
    python tools/make_pictures.py '^nine'    # only names matching a pattern
    python tools/make_pictures.py thumbs     # only the Faces and Objects thumbnails

Each picture is one entry in tools/pics.js, built from the helpers in tools/figs.js.
"""
import base64, functools, http.server, re, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
pattern = sys.argv[1] if len(sys.argv) > 1 else "."


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"


def write(folder, name, data_url):
    (ROOT / folder / f"{name}.webp").write_bytes(base64.b64decode(data_url.split(",")[1]))


with sync_playwright() as p:
    browser = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
    page = browser.new_page(viewport={"width": 1200, "height": 900})
    page.on("pageerror", lambda e: print("Error:", e))
    page.goto(base + "js/studio.js")
    page.set_content(f'<base href="{base}"><link rel="stylesheet" href="css/style.css"><style>.rh .stage{{width:100%;height:100%}}.pad{{display:none}}</style><p>.</p>')
    for f in ("vendor/three.min.js", "js/studio.js", "tools/scenes.js"):
        page.add_script_tag(path=str(ROOT / f))
    page.add_script_tag(content="\n".join((ROOT / f).read_text(encoding="utf-8") for f in ("tools/figs.js", "tools/pics.js")) + "\nwindow.PICS=PICS;window.thumbs=thumbs;")
    page.evaluate("document.fonts.load('600 40px \"Open Sans\"')")
    if pattern in (".", "thumbs"):
        for name, url in page.evaluate("async()=>{const o=await thumbs(),r={};for(const k in o)r[k]=o[k].toDataURL('image/webp',.86);return r}").items():
            write("img", name, url)
    names = [n for n in page.evaluate("Object.keys(PICS)") if re.search(pattern, n)]
    for name in names:
        write("pic", name, page.evaluate("async n=>(await PICS[n]()).toDataURL('image/webp',.84)", name))
    print(f"{len(names)} pictures drawn")
    browser.close()
