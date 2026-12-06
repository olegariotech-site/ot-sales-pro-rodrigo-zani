"""Responsive copies of the existing preview-released Hero. Never writes originals."""
from pathlib import Path
from PIL import Image
import hashlib, json

root=Path(__file__).resolve().parents[1]
inventory=json.loads((root/'config/photography.json').read_text())
item=next(a for a in inventory['assets'] if a['path']=='assets/images/hero/renault-master-hero.webp')
release=item.get('previewRelease',{})
assert item.get('directionPreviewApproved') and item.get('directionApprovalEvidence')
assert release.get('kind')=='manufacturer-reference' and release.get('scope')=='public-preview-only'
assert release.get('path')==item['path'] and release.get('sha256')==item['sha256'] and item['status']!='blocked'
source=root/item['path']; raw=source.read_bytes()
assert hashlib.sha256(raw).hexdigest()==item['sha256']
image=Image.open(source)
assert (image.width,image.height,image.format)==(item['width'],item['height'],item['format'])
out=root/'.local-review/public-generated';out.mkdir(parents=True,exist_ok=True)
variants=[]
for width in [640,960,1440,1920]:
    height=round(image.height*width/image.width)
    filename=f'renault-master-hero-{width}.webp'
    image.resize((width,height),Image.Resampling.LANCZOS).save(out/filename,'WEBP',quality=88,method=6)
    variants.append({'src':'./assets/images/authorized/'+filename,'width':width,'height':height,'bytes':(out/filename).stat().st_size})
(root/'.local-review/hero-variants.json').write_text(json.dumps(variants,indent=2))
assert hashlib.sha256(source.read_bytes()).hexdigest()==item['sha256']
print('Four responsive Hero derivatives; original and release authorization unchanged.')
