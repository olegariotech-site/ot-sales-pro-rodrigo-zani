import {readFile,mkdir,cp} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {branding} from '../src/data/branding.js';
import {socialMetadata} from '../src/social.js';
export const disclosureScopeAllows=(item,publication)=>item.authorizationScope!=='public-preview-only'||Boolean(publication.demo&&publication.previewUrlApproved);

export async function prepareBranding({reviewLocal,output,publication}) {
 branding.logo=null;
 const manifest=JSON.parse(await readFile('config/branding-social.json','utf8'));
 for(const asset of manifest.assets)if(createHash('sha256').update(await readFile(asset.path)).digest('hex')!==asset.sha256)throw Error(`Source changed: ${asset.path}`);
 const identity=manifest.identity.disclosureApproved&&Boolean(manifest.identity.authorizationEvidence)&&disclosureScopeAllows(manifest.identity,publication);
 const permitted=id=>{const asset=manifest.assets.find(a=>a.id===id);return reviewLocal||Boolean(identity&&asset?.publicationApproved&&asset.authorizationEvidence&&disclosureScopeAllows(asset,publication));};
 const files=[];
 let icons='<link rel="icon" href="./assets/favicon.svg" type="image/svg+xml">';
 if(reviewLocal||identity) {
  execFileSync('python3',['scripts/prepare-branding.py'],{stdio:'inherit'});
  const dir='.local-review/branding-generated',target='assets/images/branding/review';
  if(permitted('logo-transparent')) {
   const sources=JSON.parse(await readFile(`${dir}/variants.json`,'utf8'));
   branding.logo={width:1146,height:580,sources};
   for(const source of sources)files.push({from:`${dir}/${source.src.split('/').at(-1)}`,to:source.src.slice(2)});
  }
  const approvedIcons=[];
  if(permitted('favicon-png')){files.push({from:`${dir}/rodrigo-zani-favicon-64.png`,to:`${target}/rodrigo-zani-favicon-64.png`});approvedIcons.push(`<link rel="icon" href="./${target}/rodrigo-zani-favicon-64.png" type="image/png" sizes="64x64">`);}
  if(permitted('favicon-ico')){files.push({from:`${dir}/rodrigo-zani-favicon.ico`,to:`${target}/rodrigo-zani-favicon.ico`});approvedIcons.push(`<link rel="icon" href="./${target}/rodrigo-zani-favicon.ico" type="image/x-icon" sizes="16x16 32x32 48x48">`);}
  if(approvedIcons.length)icons=approvedIcons.join('');
 }
 const metadata=socialMetadata(manifest,publication);
 if(reviewLocal||metadata)files.push({from:'assets/images/social/rodrigo-zani-og-cover.jpg',to:'assets/images/social/rodrigo-zani-og-cover.jpg'});
 // Explicit files only. No directory copy, including in local review.
 for(const file of files){await mkdir(`${output}/${file.to.slice(0,file.to.lastIndexOf('/'))}`,{recursive:true});await cp(file.from,`${output}/${file.to}`);}
 return {icons,metadata,manifest,files};
}
