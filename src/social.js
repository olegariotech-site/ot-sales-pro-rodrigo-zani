import {esc} from '../assets/js/html.js';
export function publicationURL(value) {
 try {
  if(typeof value!=='string')return null;
  const url=new URL(value);
  if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash)return null;
  if(!url.pathname.endsWith('/')&&!url.pathname.endsWith('.html'))url.pathname+='/';
  return url;
 }catch{return null;}
}
export function socialMetadata(manifest,publication) {
 const cover=manifest.assets.find(a=>a.id==='social-cover');
 const addressApproved=publication.publicUrlApproved||publication.previewUrlApproved;
 const url=publicationURL(publication.publicUrlApproved?publication.publicUrl:publication.previewUrlApproved?publication.previewUrl:null);
 const scopeAllows=item=>item?.authorizationScope!=='public-preview-only'||Boolean(publication.demo&&publication.previewUrlApproved);
 if(!scopeAllows(manifest.identity)||!scopeAllows(cover)||!manifest.identity.disclosureApproved||!manifest.identity.authorizationEvidence||!manifest.social.metadataApproved||
    !cover?.publicationApproved||!cover.authorizationEvidence||!addressApproved||!url)return '';
 if(cover.format!=='JPEG'||cover.width!==1200||cover.height!==630||!/^assets\/images\/social\/[a-z0-9-]+\.jpg$/.test(cover.path))throw Error('Invalid social cover contract');
 const s=manifest.social,image=new URL(cover.path,url).href;
 const og={'og:title':s.title,'og:description':s.description,'og:type':s.type,'og:url':url.href,'og:image':image,'og:image:width':String(cover.width),'og:image:height':String(cover.height),'og:image:alt':s.imageAlt,'og:locale':s.locale};
 const twitter={'twitter:card':s.card,'twitter:title':s.title,'twitter:description':s.description,'twitter:image':image};
 return Object.entries(og).map(([key,value])=>`<meta property="${key}" content="${esc(value)}">`).join('')+
  Object.entries(twitter).map(([key,value])=>`<meta name="${key}" content="${esc(value)}">`).join('');
}
