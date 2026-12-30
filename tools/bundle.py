"""Build the offline main page and its companion pages with embedded assets."""
from base64 import b64encode
from pathlib import Path
from urllib.parse import quote
import json
import re
import sys
import shutil

root = Path(__file__).resolve().parents[1]
out = Path(sys.argv[1]) if len(sys.argv) > 1 else root / 'dist' / 'index.html'
companions = ('compare.html', 'panorama.html', 'dialogue.html', 'verbs.html', 'everyday.html', 'tones.html', 'replies.html', 'listen.html', 'half.html', 'core.html', 'prepositions.html', 'choices.html', 'numbers.html', 'signs.html', 'forms.html', 'bills.html')
if out.name.lower() in companions or out.resolve().parent == root:
    raise SystemExit('Choose a main page outside the source directory, separate from the companion pages.')
out.parent.mkdir(parents=True, exist_ok=True)
license_text = (root / 'LICENSE').read_text(encoding='utf8')
assert '-->' not in license_text
types = {'.mp3':'audio/mpeg', '.png':'image/png', '.webp':'image/webp', '.svg':'image/svg+xml'}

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
    if match[1] == 'data/panoramas.js':
        # A practice bundle only needs the illustrated scenes with a dialogue.
        if src in ('verbs.html','everyday.html','tones.html','replies.html','listen.html'):
            header, scenes = js.split('const panoramas = ', 1)
            # Only the scene names and thumbnails are needed for comparisons.
            selected = [{k: scene[k] for k in ('id', 'en', 'zh', 'thumb')}
                        for scene in json.loads(scenes.strip().rstrip(';'))]
            js = header + 'const panoramas = ' + json.dumps(selected, ensure_ascii=False) + ';'
        elif src == 'dialogue.html':
            catalog = (root/'data/dialogue-topics.js').read_text(encoding='utf8')
            topics = json.loads(catalog.split('const dialogueTopics = ', 1)[1].strip().rstrip(';'))
            ids = {topic.get('sources', {}).get(key, key)
                   for topic in topics for key in topic['ids']}
            header, scenes = js.split('const panoramas = ', 1)
            selected = [s for s in json.loads(scenes.strip().rstrip(';')) if s['id'] in ids]
            assert len(selected) == len(ids)
            js = header + 'const panoramas = ' + json.dumps(selected, ensure_ascii=False) + ';'
    if src in ('forms.html','bills.html') and match[1] == 'data/scene-index.js':
        prefix, payload = js.split('const panoramas = ', 1)
        ids = set(re.findall(r'"scene"\s*:\s*"([a-z]+)"', (root / 'data' / (Path(src).stem+'.js')).read_text(encoding='utf8')))
        selected = [scene for scene in json.loads(payload.strip().rstrip(';')) if scene['id'] in ids]
        assert len(selected) == len(ids) > 0
        js = prefix + 'const panoramas = ' + json.dumps(selected, ensure_ascii=False) + ';'
    if match[1] in ('data/panoramas.js', 'data/scene-index.js'):
        js = re.sub(r'"(assets/panorama/[^"]+\.webp)"',lambda m: '"'+data_uri(m[1])+'"',js)
    if match[1] == 'data/listening.js':
        js = re.sub(r'"(assets/listening/[a-z0-9-]+\.mp3)"', lambda m: '"'+data_uri(m[1])+'"', js)
    if match[1] == 'app.js':
        for path in ('assets/panorama/street-sm.webp', 'assets/panorama/immigration-sm.webp', 'assets/panorama/rental-sm.webp', 'assets/panorama/fastfood-sm.webp', 'assets/panorama/familymeal-sm.webp', 'assets/panorama/park-sm.webp', 'assets/panorama/cafe-sm.webp', 'assets/panorama/living-sm.webp', 'assets/panorama/pizza-sm.webp', 'assets/panorama/diner-sm.webp', 'assets/panorama/subway-sm.webp', 'assets/panorama/backyard-sm.webp', 'assets/panorama/parking-sm.webp', 'assets/panorama/bakery-sm.webp', 'assets/panorama/airport-sm.webp', 'assets/panorama/market-sm.webp'):
            js = js.replace(path, data_uri(path))
    if match[1] in ('compare.js','panorama.js','dialogue.js','verbs.js','everyday.js','tones.js','listen.js','half.js','core.js','prepositions.js','choices.js','numbers.js','signs.js','forms.js','bills.js'):
        js = js.replace('index.html?lang=', quote(out.name)+'?lang=')
    return '<script>' + js + '</script>'

for src in ('index.html', *companions):
    target = out if src == 'index.html' else out.with_name(src)
    html = (root / src).read_text(encoding='utf8')
    html = html.replace('</head>', '<!--\n'+license_text+'\n-->\n</head>', 1)
    html = re.sub(r'(?:href|src)="(assets/[^"]+)"',lambda m: m[0].replace(m[1],data_uri(m[1])),html)
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)"\s*/?>',styles,html)
    html = re.sub(r'<script src="([^"]+)"></script>',script,html)
    if src == 'index.html':
        assert (root / 'data/NOTICES.txt').read_text(encoding='utf8') in html
    else:
        html = html.replace('href="index.html"', 'href="'+quote(out.name)+'"')
    target.write_text(html,encoding='utf8')

# Keep the film separate so opening the course never loads the video.
movie = Path('docs/demo-zh.mp4')
(out.parent / movie).parent.mkdir(parents=True, exist_ok=True)
shutil.copyfile(root / movie, out.parent / movie)

# Keep the downloadable word-choice materials beside the offline course.
for name in ('bills.csv', 'bills-workbook.pdf', 'forms.csv', 'forms-practice.pdf', 'forms-key.pdf', 'signs.csv', 'sign-sheets.zip', 'numbers.csv', 'number-sheets.zip', 'word-choice-cards.zip', 'word-choices.csv', 'choices-in-context.csv'):
    shutil.copyfile(root / 'docs' / name, out.parent / 'docs' / name)
