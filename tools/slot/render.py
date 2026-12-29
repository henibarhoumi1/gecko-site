# Writes the workspace covers. The opening's reel now comes from tools/reel.
import io, os
from PIL import Image
from playwright.sync_api import sync_playwright
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, '../../public/work')
with sync_playwright() as p:
    b = p.chromium.launch()
    c = b.new_page(viewport={'width': 1620, 'height': 480}); c.goto('file://' + here + '/covers.html')
    for n in ['coffee', 'pilates', 'parcel', 'macaron', 'bag', 'perfume']:
        Image.open(io.BytesIO(c.locator('#' + n).screenshot())).convert('RGB').save(f'{out}/covers/{n}.webp', quality=88, method=6)
