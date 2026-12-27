"""Build the offline main page and its sibling compare.html with embedded assets."""
from base64 import b64encode
from pathlib import Path
from urllib.parse import quote
import re
import sys

root = Path(__file__).resolve().parents[1]
out = Path(sys.argv[1]) if len(sys.argv) > 1 else root / 'dist' / 'index.html'
if out.name.lower() == 'compare.html' or out.resolve().parent == root:
    raise SystemExit('Choose a main page outside the source directory, separate from compare.html.')
out.parent.mkdir(parents=True, exist_ok=True)
license_text = (root / 'LICENSE').read_text(encoding='utf8')
assert '-->' not in license_text
types = {'.png':'image/png', '.webp':'image/webp', '.svg':'image/svg+xml'}

def data_uri(path):
    data = b64encode((root / path).read_bytes()).decode('ascii')
    return 'data:' + types[Path(path).suffix] + ';base64,' + data

def styles(match):
    css = (root / match[1]).read_text(encoding='utf8')
    css = re.sub(r'url\((assets/[^)]+)\)', lambda m: 'url('+data_uri(m[1])+')', css)
    return '<style>' + css + '</style>'

def script(match):
    js = (root / match[1]).read_text(encoding='utf8')
    if '</script' in js.lower():
        raise ValueError('Unexpected script delimiter')
    if match[1] == 'compare.js':
        js = js.replace('index.html?lang=', quote(out.name)+'?lang=')
    return '<script>' + js + '</script>'

for src, target in [('index.html',out),('compare.html',out.with_name('compare.html'))]:
    html = (root / src).read_text(encoding='utf8')
    html = html.replace('<html lang="zh-CN">','<html lang="zh-CN">\n<!--\n'+license_text+'\n-->')
    html = re.sub(r'(?:href|src)="(assets/[^"]+)"',lambda m: m[0].replace(m[1],data_uri(m[1])),html)
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">',styles,html)
    html = re.sub(r'<script src="([^"]+)"></script>',script,html)
    if src == 'index.html':
        assert (root / 'data/NOTICES.txt').read_text(encoding='utf8') in html
    else:
        html = html.replace('href="index.html"', 'href="'+quote(out.name)+'"')
    target.write_text(html,encoding='utf8')
