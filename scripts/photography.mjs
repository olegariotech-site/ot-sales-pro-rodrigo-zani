import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mediaSlots,mediaPolicy} from '../assets/js/data/media.js';
import {publication} from '../assets/js/data/publication.js';
const directionRelease=a=>{
 const p=a?.previewRelease;
 if(!a?.directionPreviewApproved||!a.directionApprovalEvidence||p?.scope!=='public-preview-only'||a.status==='blocked')return false;
 if(p.kind==='manufacturer-reference')return a.status!=='delivery'&&p.path===a.path&&p.sha256===a.sha256;
 return p.kind==='delivery-authorized'&&a.status==='delivery'&&/^assets\/images\/preview\/[0-9a-z-]+-(autorizada|placa)\.webp$/.test(p.path)&&p.path!==a.path&&(a.slots.includes('delivery.02')?p.path.endsWith('-placa.webp'):p.sha256===a.sha256);
};
export const photographApproved=a=>Boolean(publication.demo&&publication.previewUrlApproved&&a?.status!=='blocked'&&((a?.publicationApproved&&a.authorizationEvidence&&a.authorizationScope==='public-preview-only'&&!a.publicationBlocks?.length)||directionRelease(a)));
export async function photography({reviewLocal=false}={}){
 const inventory=JSON.parse(await readFile('config/photography.json','utf8'));
 for(const a of inventory.assets)if(createHash('sha256').update(await readFile(a.path)).digest('hex')!==a.sha256)throw Error(`Original changed: ${a.path}`);
 mediaPolicy.localReview=reviewLocal;
 for(const slot of Object.values(mediaSlots)){slot.asset=null;delete slot.reviewNote;}
 const selected=reviewLocal?inventory.assets:inventory.assets.filter(photographApproved);
 let heroVariants;
 if(!reviewLocal&&selected.some(a=>a.path==='assets/images/hero/renault-master-hero.webp'&&directionRelease(a))){
  execFileSync('python3',['scripts/prepare-hero.py'],{stdio:'inherit'});
  heroVariants=JSON.parse(await readFile('.local-review/hero-variants.json','utf8'));
 }
 const publicFiles=new Set();
 if(selected.length){
  execFileSync('python3',['scripts/prepare-media.py',...(reviewLocal?[]:['--public-authorized'])],{stdio:'inherit'});
  const variants=JSON.parse(await readFile(reviewLocal?'.local-review/variants.json':'.local-review/public-variants.json','utf8'));
  for(const item of selected)for(const key of item.slots){
   if(!mediaSlots[key]||item.status==='blocked')throw Error(`Blocked/unknown association: ${key}`);
   const release=!reviewLocal&&directionRelease(item)?item.previewRelease:null;
   let desktop,width=item.width,height=item.height,alt=item.alt,sourceNote;
   if(release){
    const bytes=await readFile(release.path);
    if(bytes.length!==release.bytes||createHash('sha256').update(bytes).digest('hex')!==release.sha256)throw Error('Preview asset changed: '+release.path);
    width=release.width;height=release.height;sourceNote=release.caption;
    desktop=heroVariants&&release.path==='assets/images/hero/renault-master-hero.webp'?heroVariants:[{src:'./'+release.path,width,height,bytes:bytes.length}];
    if(release.kind==='delivery-authorized'&&key==='delivery.02')alt+=' Placa de terceiro protegida.';
   }else desktop=variants[item.path];
   let mobile=desktop?.filter(v=>v.width<=960)||[];
   if(release&&!heroVariants?.includes(desktop[0]))mobile=desktop;
   const mobilePortrait=inventory.assets.find(a=>a.path==='assets/images/profile/rodrigo-zani-portrait-mobile.webp');
   if(key==='portrait'&&(reviewLocal||photographApproved(mobilePortrait)))mobile=variants[mobilePortrait.path];
   if(!desktop?.length||!mobile?.length)throw Error(`Missing authorized derivatives: ${key}`);
   mediaSlots[key].asset={approved:!reviewLocal,publicationApproved:!reviewLocal,reviewOnly:reviewLocal,alt,desktop,mobile,width,height,...(sourceNote?{sourceNote}:{})};
   if(key.startsWith('delivery.')||key.startsWith('master-')||key.startsWith('kangoo'))mediaSlots[key].fit='contain';
   if(!reviewLocal)for(const v of [...desktop,...mobile])publicFiles.add(v.src.slice(2));
  }
 }


 if(!reviewLocal)for(const view of inventory.referenceViews||[]){const slot=mediaSlots[view.slot];if(slot&&!slot.asset&&mediaSlots[view.reference]?.asset){slot.referenceKey=view.reference;slot.reviewNote=view.note;}}
 const browserModule=`\n// Generated from validated source records; no URL/storage activation switch.\nmediaPolicy.localReview=${reviewLocal};\nObject.assign(mediaSlots,${JSON.stringify(mediaSlots)});\n`;
 return {publicFiles,browserModule,inventory};
}
