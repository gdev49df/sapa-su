"""Скачивает фото и PDF со старого сайта в папку media/ и переключает ссылки на неё.
Ссылки меняются только если скачались все файлы."""
import glob, pathlib, sys, time, urllib.parse, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://sapa-su.kz'
MAP = [(SITE + '/storage/app/media/', 'media/'),
       (SITE + '/storage/app/uploads/', 'media/uploads/'),
       (SITE + '/themes/', 'media/themes/')]

def local(url):
    for old, new in MAP:
        if url.startswith(old):
            return new + urllib.parse.unquote(url[len(old):])
    raise ValueError(url)

failed = []
for url in (ROOT / 'tools/media.txt').read_text(encoding='utf-8').split('\n'):
    if not url:
        continue
    path = (ROOT / local(url)).resolve()
    if ROOT / 'media' not in path.parents:
        sys.exit('Недопустимый путь: ' + url)
    if path.exists():
        continue
    req = urllib.request.Request(urllib.parse.quote(url, safe=':/%?=&()'), headers={'User-Agent': 'Mozilla/5.0'})
    for attempt in range(3):
        try:
            data = urllib.request.urlopen(req, timeout=60).read()
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
            break
        except Exception as error:
            if attempt == 2:
                failed.append(f'{url}: {error}')
            time.sleep(3)

if failed:
    sys.exit('Не скачались, ссылки не менял:\n' + '\n'.join(failed))

for name in glob.glob(str(ROOT / '*.html')) + [str(ROOT / 'script.js'), str(ROOT / 'content.js')]:
    file = pathlib.Path(name)
    text = file.read_text(encoding='utf-8')
    text = text.replace("M=S+'/storage/app/media/'", "M='media/'")
    text = text.replace("U=S+'/storage/app/uploads/public/'", "U='media/uploads/public/'")
    text = text.replace("S+'/themes/", "'media/themes/")
    for old, new in MAP:
        text = text.replace(old, new)
    file.write_text(text, encoding='utf-8')
print('Готово: файлы лежат в media/')
