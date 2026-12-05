"""Separate responsive brand variants. All five source files remain untouched."""
from pathlib import Path
from PIL import Image
import json, hashlib
root = Path(__file__).resolve().parents[1]
inventory = json.loads((root / 'config/branding-social.json').read_text())
out = root / '.local-review/branding-generated'
out.mkdir(parents=True, exist_ok=True)
for item in inventory['assets']:
    raw = (root / item['path']).read_bytes()
    if hashlib.sha256(raw).hexdigest() != item['sha256']:
        raise RuntimeError('Brand/social source changed: ' + item['path'])
logo = Image.open(root / 'assets/images/branding/rodrigo-zani-logo-transparent.png')
variants = []
for width in [208, 416, 624]:
    height = round(logo.height * width / logo.width)
    name = f'rodrigo-zani-logo-{width}.webp'
    logo.resize((width, height), Image.Resampling.LANCZOS).save(out / name, 'WEBP', lossless=True, method=4)
    variants.append({'src':'./assets/images/branding/review/' + name,'width':width,'height':height,'bytes':(out / name).stat().st_size})
png = Image.open(root / 'assets/images/branding/rodrigo-zani-favicon.png')
png.resize((64, 64), Image.Resampling.LANCZOS).save(out / 'rodrigo-zani-favicon-64.png', optimize=True)
ico = Image.open(root / 'assets/images/branding/rodrigo-zani-favicon.ico')
ico.ico.getimage((48,48)).save(out / 'rodrigo-zani-favicon.ico', format='ICO', sizes=[(16,16),(32,32),(48,48)])
(out / 'variants.json').write_text(json.dumps(variants, indent=2))
print('Brand variants generated; five source hashes preserved.')
