"""Build an offline headword and sense index. Input archives are cached outside the repo."""
import collections
import hashlib
import json
from pathlib import Path
import re
import sys
from urllib.request import urlopen
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
COW = 'https://raw.githubusercontent.com/omwn/omw-data/406bf83b3c507a3d1f26e88252d5d66893fd36bf/wns/cow/'
WN = 'https://raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/corpora/wordnet.zip'
CACHE = Path(sys.argv[1]) if len(sys.argv)>1 else Path.home()/'.cache'/'field-english'
CACHE.mkdir(parents=True, exist_ok=True)

def fetch(filename,url,digest):
    path = CACHE/filename
    data = path.read_bytes() if path.exists() else urlopen(url,timeout=90).read()
    if hashlib.sha256(data).hexdigest()!=digest:
        raise ValueError('Unexpected source version: '+filename)
    if not path.exists():
        path.write_bytes(data)
    return path

def index(archive, cow):
    # OMW uses the original Princeton 3.0 offsets. They do not match OEWN 2025.
    senses = collections.defaultdict(list)
    for row in cow.read_text(encoding='utf8').splitlines():
        if row.startswith('#'):
            continue
        sid,kind,zh=row.split('\t')[:3]
        zh=zh.strip()
        if kind=='cmn:lemma' and re.fullmatch(r'[一-龥]{1,15}',zh) and zh not in senses[sid]:
            senses[sid].append(zh)
    result = collections.defaultdict(list)
    for part in ['noun','verb','adj','adv']:
        for line in archive.read('wordnet/index.'+part).decode('ascii').splitlines():
            if line.startswith(' '):
                continue
            key,pos,count,*info=line.split()
            key=key.replace('_',' ')
            if not re.fullmatch("[a-z][a-z '-]{1,39}",key):
                continue
            for offset in info[-int(count):]:
                sid=offset+'-'+pos
                if sid in senses:
                    result[key].append([sid,'、'.join(senses[sid])])
    return dict(sorted(result.items()))

if __name__=='__main__':
    cow=fetch('cow.tab',COW+'wn-data-cmn.tab','379fd2e41d3e1395f9f27cf23a39c6181849ffb4020c14a07ed2a4d4dd651122')
    license_cow=fetch('cow.LICENSE',COW+'LICENSE','81a3cb1f97e120581d67c71424f2de5dd96325d951f991e8a092147a2a4b2321')
    with ZipFile(fetch('wn.zip',WN,'cbda5ea6eef7f36a97a43d4a75f85e07fccbb4f23657d27b4ccbc93e2646ab59')) as archive:
        data=index(archive,cow)
        notice=archive.read('wordnet/LICENSE').decode()+'\n\n'+license_cow.read_text()
    text=json.dumps(data,ensure_ascii=False,separators=(',',':'))
    (ROOT/'data/dictionary.js').write_text('/*\n'+notice+'\n*/\nconst lexicon = new Map(Object.entries('+text+'));\n',encoding='utf8')
    (ROOT/'data/NOTICES.txt').write_text(notice,encoding='utf8')
    print(len(data),'headwords,',sum(map(len,data.values())),'headword-sense pairs.')
