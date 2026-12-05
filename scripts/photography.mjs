import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mediaSlots,mediaPolicy,approvedAsset} from '../assets/js/data/media.js';

export async function photography({reviewLocal=false}={}) {
 const inventory=JSON.parse(await readFile('config/photography.json','utf8'));
 for(const asset of inventory.assets) {
  const bytes=await readFile(asset.path);
  if(createHash('sha256').update(bytes).digest('hex')!==asset.sha256) throw Error(`Original changed: ${asset.path}`);
 }
 if(reviewLocal) {
  execFileSync('python3',['scripts/prepare-media.py'],{stdio:'inherit'});
  const variants=JSON.parse(await readFile('.local-review/variants.json','utf8'));
  mediaPolicy.localReview=true;
  for(const item of inventory.assets) for(const key of item.slots) {
   if(!mediaSlots[key])throw Error(`Unknown photography slot: ${key}`);
   if(item.status==='blocked')throw Error(`Blocked association: ${key}`);
   const desktop=variants[item.path];
   let mobile=desktop.filter(v=>v.width<=960);
   if(key==='portrait')mobile=variants['assets/images/profile/rodrigo-zani-portrait-mobile.webp'];
   mediaSlots[key].asset={reviewOnly:true,publicationApproved:false,alt:item.alt,desktop,mobile,width:item.width,height:item.height};
   if(key.startsWith('delivery.')||key.startsWith('master-')||key.startsWith('kangoo'))mediaSlots[key].fit='contain';
  }
  for(const key of ['master-pro.exterior','master-pro.gallery','master-pro.interior'])mediaSlots[key].reviewNote='Versão Pro em conferência';
  for(const key of ['master-minibus.interior','master-vitre.interior'])mediaSlots[key].reviewNote='Interior correto ainda pendente';
 }
 // A legacy approved flag alone cannot put one of the pending candidates in a public build.
 const publicFiles=new Set();
 if(!reviewLocal)for(const slot of Object.values(mediaSlots))if(slot.asset) {
  if(!approvedAsset(slot.asset))throw Error(`Non-public asset in public slot: ${slot.key}`);
  for(const variant of [...slot.asset.desktop,...slot.asset.mobile]) {
   const record=inventory.assets.find(a=>a.path===variant.src.replace(/^\.\//,''));
   if(!record?.publicationApproved||!record.authorizationEvidence||record.publicationBlocks?.length)throw Error(`Missing publication authorization: ${variant.src}`);
   publicFiles.add(variant.src.replace(/^\.\//,''));
  }
 }
 const browserModule=reviewLocal?`\n// Baked into isolated loopback review output only.\nmediaPolicy.localReview=true;\nObject.assign(mediaSlots,${JSON.stringify(mediaSlots)});\n`:'';
 return {publicFiles,browserModule,inventory};
}
