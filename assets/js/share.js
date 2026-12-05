import {profile,publication,channels} from './config.js';
import {authorizedChannel} from './data/contacts.js';
export function approvedUrl(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null;}catch{return null;}}
export const approvedPublicUrl=()=>publication.publicUrlApproved&&!publication.demo?approvedUrl(publication.publicUrl):null;
export const approvedShareUrl=()=>publication.demo?(publication.previewUrlApproved?approvedUrl(publication.previewUrl):null):approvedPublicUrl();
export function shareText(){return `${profile.name} — ${profile.specialty}. Perfil demonstrativo OT SALES PRO. Informações em confirmação.${approvedShareUrl()?`\nPrévia demonstrativa: ${approvedShareUrl()}`:''}`;}
export function vcard(){
 const esc=s=>String(s).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');
 const lines=['BEGIN:VCARD','VERSION:3.0',`N:;${esc(profile.name)};;;`,`FN:${esc(profile.name)}`,`TITLE:${esc(profile.specialty)}`,'NOTE:Perfil demonstrativo. Divulgação de contato e vínculo profissional aguardam autorização.'];
 if(authorizedChannel('automotive',profile.confirmed)) lines.push(`TEL;TYPE=CELL:+${channels.automotive.whatsapp}`);
 const url=approvedShareUrl();if(url)lines.push(`URL:${url}`);
 lines.push('END:VCARD');
 return lines.map(line=>{let result='',current='';for(const char of line){if(new TextEncoder().encode(current+char).length>75){result+=current+'\r\n';current=' ';}current+=char;}return result+current;}).join('\r\n')+'\r\n';
}
export function download(text,type,name){const url=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
export async function copyText(text,field){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);return true;}}catch{}field.value=text;field.hidden=false;field.focus();field.select();return false;}
export function whatsappUrl(phone,message){return /^\d{10,15}$/.test(phone)?`https://wa.me/${phone}?text=${encodeURIComponent(message)}`:null;}
