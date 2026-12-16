# Usage: start the site (npm run build && npm start), then: python3 scripts/shots.py http://localhost:3000
import io, sys, pathlib
from PIL import Image
from playwright.sync_api import sync_playwright

base = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:3000'
out = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'shots'
colorways = ['forge', 'chrome', 'ember', 'phantom', 'anvil', 'molten']
angles = sys.argv[2].split(',') if len(sys.argv) > 2 else ['side', 'hero', 'heel']

with sync_playwright() as p:
    browser = p.chromium.launch(channel='chrome', args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    page = browser.new_page(viewport={'width': 1200, 'height': 900})
    for c in colorways:
        for a in angles:
            page.goto(f'{base}/studio?c={c}&a={a}')
            page.wait_for_selector('canvas[data-ready]', timeout=120000)
            data = page.evaluate("document.querySelector('canvas').toDataURL('image/png')")
            import base64
            im = Image.open(io.BytesIO(base64.b64decode(data.split(',')[1]))).convert('RGBA')
            im.save(out / f'{c}-{a}.webp', quality=86, method=6)
            print(c, a)
    browser.close()
