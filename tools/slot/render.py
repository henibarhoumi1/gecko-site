# Films film.html (180 frames), then writes the reel, its 36 scroll frames, its poster and the workspace covers.
import io, os, subprocess, tempfile
from PIL import Image
from playwright.sync_api import sync_playwright
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, '../../public/work')
tmp = tempfile.mkdtemp()
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 1620, 'height': 960}, device_scale_factor=1)
    g.goto('file://' + here + '/film.html'); g.evaluate("document.fonts.load('100px S')")
    for f in range(180):
        g.evaluate(f'draw({f})'); g.locator('canvas').screenshot(path=f'{tmp}/{f:03d}.png')
    c = b.new_page(viewport={'width': 1620, 'height': 480}); c.goto('file://' + here + '/covers.html')
    for n in ['coffee', 'pilates', 'parcel', 'macaron', 'bag', 'perfume']:
        Image.open(io.BytesIO(c.locator('#' + n).screenshot())).convert('RGB').save(f'{out}/covers/{n}.webp', quality=88, method=6)
for i in range(36):
    Image.open(f'{tmp}/{round(i * 179 / 35):03d}.png').convert('RGB').resize((450, 800), Image.LANCZOS).save(f'{out}/slot/film/{i + 1:02d}.webp', quality=82, method=6)
Image.open(f'{tmp}/062.png').convert('RGB').save(f'{out}/slot/poster.webp', quality=88, method=6)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{tmp}/%03d.png', '-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', f'{out}/slot/slot.mp4'], check=True)
