import {connectChannels} from '../../assets/js/data/contacts.js';
import {connectPresentation} from '../data/connect.js';
import {esc} from './ui.js';
const drawings={
 whatsapp:'<path d="M20 11a8 8 0 0 1-12 7l-5 2 2-5A8 8 0 1 1 20 11Z"/><path d="m8 7 2 3-1 1 3 3 1-1 3 2"/>',
 linkedin:'<path d="M5 9v10M5 5v.5M10 19V9m0 4c0-5 8-5 8 0v6"/>',
 instagram:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.1"/>',
 facebook:'<path d="M14 21V4h5M8 10h10"/>',
 threads:'<path d="M18 7c-2-5-14-5-14 5s13 12 15 4c2-7-11-9-11-2 0 5 9 3 9-3 0-5-5-7-8-5"/>',
};
const icon=id=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawings[id]}</svg>`;
export function smartConnect({footer=false}={}){
 const rows=Object.values(connectChannels).filter(c=>c.id!=='whatsapp'&&(!c.optional||c.identified||connectPresentation.local));
 return `<div class="smart-connect" data-smart-connect><p class="connect-heading">Conexões profissionais</p><p class="small connect-notice">Canais em homologação. Abertura externa desativada.</p><div class="connect-list">${footer?`<button type="button" class="connect-whatsapp" data-connect-whatsapp aria-label="WhatsApp, preparar mensagem sem envio">${icon('whatsapp')}<span>WhatsApp</span></button>`:''}${rows.map(c=>{
  const address=connectPresentation.local?connectPresentation.candidates.channels[c.id]:null;
  return `<details class="connect-channel" data-connect="${c.id}"><summary>${icon(c.id)}<span>${esc(c.label)}</span><span class="sr-only"> — ver autorizações pendentes, sem abrir rede</span></summary><div class="connect-detail"><p><strong>${esc(c.role)}</strong></p><dl><div><dt>Identificação</dt><dd>${c.identified?'Identificado pela direção':'Candidato em conferência'}</dd></div><div><dt>Homologação</dt><dd>${c.homologated?'Aprovada':'Pendente'}</dd></div><div><dt>Divulgação</dt><dd>${c.disclosureApproved?'Autorizada':'Não autorizada'}</dd></div><div><dt>Ativação</dt><dd>${c.activationApproved?'Aprovada':'Desativada'}</dd></div></dl>${address?`<p class="connect-address">Candidato local: <code>${esc(address)}</code></p>`:''}</div></details>`;
 }).join('')}</div></div>`;
}
export function localSocialPreviewLink(){return connectPresentation.local?'<a class="button outline local-social-preview" href="./social-preview.html">Ver capa de compartilhamento</a>':'';}
