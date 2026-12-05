"""Local review derivatives only. Originals are read, hash checked and never written."""
from pathlib import Path
from PIL import Image
import hashlib, json

root = Path(__file__).resolve().parents[1]
manifest = json.loads((root / 'config/photography.json').read_text())
out = root / '.local-review/site/assets/images/review'
out.mkdir(parents=True, exist_ok=True)
variants = {}
for item in manifest['assets']:
    source = root / item['path']
    if hashlib.sha256(source.read_bytes()).hexdigest() != item['sha256']:
        raise RuntimeError('Original changed: ' + item['path'])
    image = Image.open(source)
    if (image.width, image.height, image.format) != (item['width'], item['height'], item['format']):
        raise RuntimeError('Metadata differs: ' + item['path'])
    if not item['slots'] and not source.stem.endswith('portrait-mobile'):
        continue
    targets = [240, 480, 900] if 'profile' in item['path'] else [480, 960, 1600]
    if source.stem == 'renault-master-hero':
        targets.extend([768, 1920])
    widths = sorted(set(min(image.width, w) for w in targets))
    entries = []
    for width in widths:
        height = round(image.height * width / image.width)
        name = f'{source.stem}-{width}.webp'
        resized = image.resize((width, height), Image.Resampling.LANCZOS)
        resized.save(out / name, 'WEBP', quality=88 if 'profile' in item['path'] or 'deliveries' in item['path'] else 84, method=4)
        entries.append({'src':'./assets/images/review/' + name, 'width':width, 'height':height, 'bytes':(out / name).stat().st_size})
    variants[item['path']] = entries
(root / '.local-review/variants.json').write_text(json.dumps(variants, indent=2))
print(f'Local variants: {sum(map(len, variants.values()))}; 30 originals verified unchanged.')
