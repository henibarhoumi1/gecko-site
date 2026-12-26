# The pictures shown when a page is shared (WhatsApp, Instagram, LinkedIn): 1200 x 630, under 100 KB each so WhatsApp always
# shows them. The home page keeps the logo; every other page shows its own headline, read from src/i18n/copy.txt.
# Run after a headline changes: python3 tools/share/render.py. A new page: add it to PAGES here and to `shared` in src/layouts/Base.astro.
import html, io, os, re
from PIL import Image
from playwright.sync_api import sync_playwright
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.join(here, '../..'); out = os.path.join(root, 'public/og')
PAGES = {
    'offer': 'A month of content, one *standard*',
    'work': 'Our first shoot is in *January 2027.*',
    'studio': 'A studio in Tunis, for brands with *taste*',
    'contact': 'Tell us about your *brand*',
    'join': 'Make the work *with us*',
    'pilates': 'The hardest part is the *door*',
    'food': 'They choose before they *sit down*',
    'fashion': 'On a hanger, a dress says *nothing*',
}
copy = dict(l.split('¦') for l in open(f'{root}/src/i18n/copy.txt', encoding='utf-8').read().split('\n') if '¦' in l and not l.startswith('#'))
star = 'M0 -100C9 -55 14 -32 23 -23C32 -14 55 -9 100 0C55 9 32 14 23 23C14 32 9 55 0 100C-9 55 -14 32 -23 23C-32 14 -55 9 -100 0C-55 -9 -32 -14 -23 -23C-14 -32 -9 -55 0 -100Z'
stars = f'<svg viewBox="0 0 300 260"><path d="{star}" transform="translate(100 150)"/><path d="{star}" transform="translate(204 58) scale(.52)"/><path d="{star}" transform="translate(226 192) scale(.72)"/></svg>'
file = lambda p: 'file://' + os.path.abspath(f'{root}/public/{p}')
css = f'''@font-face{{font-family:S;src:url({file('fonts/instrument-serif.woff2')})}}@font-face{{font-family:S;font-style:italic;src:url({file('fonts/instrument-serif-italic.woff2')})}}
*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;overflow:hidden;color:#0A0A0A;background:radial-gradient(46% 70% at 88% 100%,rgba(207,224,242,.75),rgba(207,224,242,0)),radial-gradient(40% 60% at 60% 108%,rgba(218,212,243,.75),rgba(218,212,243,0)),#fff}}
h1{{position:absolute;left:80px;top:72px;max-width:980px;font:400 132px/.94 S;letter-spacing:-.025em;text-wrap:balance}}em{{letter-spacing:-.02em}}svg{{display:inline-block;width:.5em;margin-left:.14em;vertical-align:.3em}}
img{{position:absolute;left:80px;bottom:66px;width:340px}}body.home{{display:grid;place-items:center}}body.home img{{position:static;width:860px}}'''
logo = f'<img src="{file("img/logo-one-line.png")}">'
def page(body, cls=''): return f'<!doctype html><meta charset=utf-8><style>{css}</style><body class="{cls}">{body}{logo}'
def line(s):
    s = html.escape(s); s = re.sub(r' ([:;?!%])', '\u00a0\\1', s); s = re.sub(r'(\w)-(\w)', '\\1\u2060-\u2060\\2', s)
    return re.sub(r'\*([^*]+)\*$', lambda m: ' '.join(f'<em>{w}</em>' for w in m[1].split(' ')[:-1]) + f' <span style="white-space:nowrap"><em>{m[1].split(" ")[-1]}</em>{stars}</span>', s)
os.makedirs(out, exist_ok=True); tmp = os.path.join(here, '.page.html')
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 1200, 'height': 630})
    def shot(name, doc):
        open(tmp, 'w', encoding='utf-8').write(doc); g.goto('file://' + tmp); g.evaluate('document.fonts.ready')
        Image.open(io.BytesIO(g.screenshot())).convert('RGB').save(f'{out}/{name}.jpg', quality=88, optimize=True, progressive=True)
    shot('home', page('', 'home'))
    for k, en in PAGES.items():
        for l, s in (('en', en), ('fr', copy[en])): shot(f'{k}-{l}', page(f'<h1>{line(s)}</h1>'))
os.remove(tmp)
