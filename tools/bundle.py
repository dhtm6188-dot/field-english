"""Bundle the static site as one offline page. Preserves upstream notices."""
from pathlib import Path
from base64 import b64encode
import re
import sys

root=Path(__file__).resolve().parents[1]
out=Path(sys.argv[1]) if len(sys.argv)>1 else root/'dist'/'在场英语.html'
html=(root/'index.html').read_text(encoding='utf8')
license_text=(root/'LICENSE').read_text(encoding='utf8')
assert '-->' not in license_text
html=html.replace('<html lang="zh-CN">','<html lang="zh-CN">\n<!--\n'+license_text+'\n-->')
css=(root/'style.css').read_text(encoding='utf8')
for path in sorted((root/'assets').rglob('*')):
    if path.suffix not in ('.png','.webp'):continue
    css=css.replace(path.relative_to(root).as_posix(),'data:image/'+path.suffix[1:]+';base64,'+b64encode(path.read_bytes()).decode())
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
def inline(match):
    text=(root/match.group(1)).read_text(encoding='utf8')
    if '</script' in text.lower():
        raise ValueError('Unexpected script delimiter')
    return '<script>'+text+'</script>'
html=re.sub(r'<script src="([^"]+)"></script>',inline,html)
assert (root/'data/NOTICES.txt').read_text(encoding='utf8') in html
out.parent.mkdir(parents=True,exist_ok=True)
out.write_text(html,encoding='utf8')
