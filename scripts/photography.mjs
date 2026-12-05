import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mediaSlots,mediaPolicy} from '../assets/js/data/media.js';
import {publication} from '../assets/js/data/publication.js';
export const photographApproved=a=>Boolean(a.publicationApproved&&a.authorizationEvidence&&a.authorizationScope==='public-preview-only'&&publication.demo&&publication.previewUrlApproved&&a.status!=='blocked'&&!a.publicationBlocks?.length);
export async function photography({reviewLocal=false}={}){
 const inventory=JSON.parse(await readFile('config/photography.json','utf8'));
 for(const a of inventory.assets)if(createHash('sha256').update(await readFile(a.path)).digest('hex')!==a.sha256)throw Error(`Original changed: ${a.path}`);
 mediaPolicy.localReview=reviewLocal;
 for(const slot of Object.values(mediaSlots)){slot.asset=null;delete slot.reviewNote;}
 const selected=reviewLocal?inventory.assets:inventory.assets.filter(photographApproved);
 const publicFiles=new Set();
 if(selected.length){
  execFileSync('python3',['scripts/prepare-media.py',...(reviewLocal?[]:['--public-authorized'])],{stdio:'inherit'});
  const variants=JSON.parse(await readFile(reviewLocal?'.local-review/variants.json':'.local-review/public-variants.json','utf8'));
  for(const item of selected)for(const key of item.slots){
   if(!mediaSlots[key]||item.status==='blocked')throw Error(`Blocked/unknown association: ${key}`);
   const desktop=variants[item.path];let mobile=desktop.filter(v=>v.width<=960);
   const mobilePortrait=inventory.assets.find(a=>a.path==='assets/images/profile/rodrigo-zani-portrait-mobile.webp');
   if(key==='portrait'&&(reviewLocal||photographApproved(mobilePortrait)))mobile=variants[mobilePortrait.path];
   if(!desktop?.length||!mobile?.length)throw Error(`Missing authorized derivatives: ${key}`);
   mediaSlots[key].asset={approved:!reviewLocal,publicationApproved:!reviewLocal,reviewOnly:reviewLocal,alt:item.alt,desktop,mobile,width:item.width,height:item.height};
   if(key.startsWith('delivery.')||key.startsWith('master-')||key.startsWith('kangoo'))mediaSlots[key].fit='contain';
   if(!reviewLocal)for(const v of [...desktop,...mobile])publicFiles.add(v.src.slice(2));
  }
 }
 for(const key of ['master-pro.exterior','master-pro.gallery','master-pro.interior'])mediaSlots[key].reviewNote='Vista em atualização';
 for(const key of ['master-minibus.interior','master-vitre.interior'])mediaSlots[key].reviewNote='Vista em atualização';
 const browserModule=`\n// Generated from validated source records; no URL/storage activation switch.\nmediaPolicy.localReview=${reviewLocal};\nObject.assign(mediaSlots,${JSON.stringify(mediaSlots)});\n`;
 return {publicFiles,browserModule,inventory};
}
