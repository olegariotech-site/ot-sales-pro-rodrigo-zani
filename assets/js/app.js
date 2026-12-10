import {profile,publication,steps,channels} from './config.js';
import {installSignature} from './signature.js';
import {installPrivacyNotice} from './privacy-notice.js';
import {missions,missionById,contextDescription} from './data/missions.js';
import {mediaViews,mediaCaption} from './data/media.js';
import {authorizedManualWhatsApp,authorizedNavigation,connectChannels} from './data/contacts.js';
import {catalog} from './catalog.js';
import {technicalMarkup} from './technical.js';
import {fleetSummary,validChoice} from './fleet.js';
import {mediaMarkup,installMediaFallback} from './media.js';
import {copyText,download,vcard,shareText,approvedPublicUrl,approvedShareUrl,whatsappUrl} from './share.js';

installMediaFallback();
installSignature();
// The offline single-file demo has no institutional routes.
if(location.protocol!=='file:')installPrivacyNotice();
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const announce = text => { $('#announcement').textContent = text; };
// Only explicitly approved profiles, official catalog sources, OT credit and user-initiated WhatsApp may leave this page.
document.addEventListener('click',event=>{
 const a=event.target.closest?.('a[href]');if(!a)return;
 const raw=a.getAttribute('href');if(raw.startsWith('#'))return;
 const target=new URL(a.href,location.href);
 const reviewLink=['http:','https:'].includes(target.protocol)&&target.origin===location.origin&&target.pathname.startsWith(publication.expectedBase);
 const localPage=location.protocol==='file:'&&target.protocol==='file:'&&target.pathname.slice(0,target.pathname.lastIndexOf('/'))===location.pathname.slice(0,location.pathname.lastIndexOf('/'))&&['ABRIR_DEMO.html','CAPA_E_COMPARTILHAMENTO.html'].some(name=>target.pathname.endsWith('/'+name));
 const social=Object.values(connectChannels).some(c=>c.id!=='whatsapp'&&authorizedNavigation(c)&&new URL(c.url).href===target.href);
 const whatsapp=authorizedManualWhatsApp()&&((a.id==='dialog-whatsapp'&&target.href===whatsappUrl(channels.automotive.whatsapp,$('#contact-message').value))||(a.id==='floating-whatsapp'&&[new URL(channels.automotive.url).href,whatsappUrl(channels.automotive.whatsapp,automotiveMessage())].includes(target.href)));
 const otCredit=a.id==='ot-brand-credit'&&target.href==='https://olegariotech.com.br/';
 const source=catalog.some(model=>model.source===target.href);
 if(!reviewLink&&!localPage&&!(social||whatsapp||source||otCredit)){event.preventDefault();announce('Este destino não está disponível nesta prévia.');}
},true);
let answers = {}, context = {}, step = 0;
let selected = catalog.find(product => product.id === 'master-furgao');
let view = 'exterior', lastFocus = null;

function contextText(value = context) {
  const model = catalog.find(product => product.id === value.modelId);
  return [contextDescription(value), model ? `Modelo de interesse: ${model.name}` : ''].filter(Boolean).join('\n');
}
function updateContext() {
  const text = contextText();
  $('#fleet-context').hidden = !text;
  $('#fleet-context-text').textContent = text;
  $('#contact-context').textContent = text || 'Podemos começar pela sua operação.';
  all('[data-mission]').forEach(link => link.classList.toggle('is-selected', link.dataset.mission === context.missionId));
  if (!$('#fleet-result').hidden) $('#fleet-summary').value = fleetSummary(answers, context) || '';
  updateFloatingContact();
}
function updateFloatingContact(){
 const link=$('#floating-whatsapp');
 if(link&&authorizedManualWhatsApp())link.href=whatsappUrl(channels.automotive.whatsapp,automotiveMessage());
}
function showStep(focus = false) {
  $('#fleet-form').hidden = false;
  $('#fleet-result').hidden = true;
  $('#fleet-error').textContent = '';
  const fieldset = document.createElement('fieldset');
  const legend = document.createElement('legend');
  legend.textContent = steps[step].question;
  fieldset.setAttribute('aria-describedby', 'fleet-error');
  fieldset.append(legend);
  for (const [i, value] of steps[step].options.entries()) {
    const label = document.createElement('label'); label.className = 'choice';
    const input = document.createElement('input');
    Object.assign(input, {type:'radio', name:steps[step].key, id:`fleet-${step}-${i}`, value, checked:answers[steps[step].key] === value});
    input.addEventListener('change', () => { answers[steps[step].key] = value; $('#fleet-error').textContent = ''; updateFloatingContact(); });
    label.append(input, document.createTextNode(value)); fieldset.append(label);
  }
  $('#fleet-step').replaceChildren(fieldset);
  $('#fleet-back').hidden = step === 0;
  $('#fleet-next').firstChild.textContent = step === 3 ? 'Preparar minha conversa' : 'Continuar';
  all('[data-progress]').forEach((el,i) => {
    if (i === step) el.setAttribute('aria-current','step'); else el.removeAttribute('aria-current');
    el.dataset.complete = String(i < step);
  });
  updateContext();
  if (focus) { legend.tabIndex = -1; legend.focus(); }
}
$('#fleet-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!validChoice(step,answers[steps[step].key])) {
    $('#fleet-error').textContent = 'Escolha uma opção para continuar.';
    $('#fleet-step input').focus(); return;
  }
  if (step < 3) { step++; showStep(true); return; }
  const summary = fleetSummary(answers,context);
  if (!summary) return;
  $('#fleet-form').hidden = true; $('#fleet-result').hidden = false;
  $('#fleet-summary').value = summary; $('#result-title').focus();
  updateFloatingContact();
  announce('Resumo gerado. Nada foi enviado.');
});
$('#fleet-back').addEventListener('click', () => { step = Math.max(0,step-1); showStep(true); });
$('#fleet-edit').addEventListener('click', () => { step=0; showStep(true); });
$('#fleet-reset').addEventListener('click', () => {
  answers={}; context={}; step=0; $('#fleet-summary').value=''; showStep(true); announce('Escolhas e contexto apagados.');
});
$('#clear-context').addEventListener('click', () => { context={}; updateContext(); announce('Contexto retirado. Suas escolhas foram preservadas.'); });
$('#copy-summary').addEventListener('click', async () => {
  const ok=await copyText($('#fleet-summary').value,$('#fleet-summary'));
  announce(ok?'Resumo copiado.':'Selecione e copie o resumo manualmente.');
});
for (const link of all('[data-mission]')) link.addEventListener('click', () => {
  const mission=missionById(link.dataset.mission); if (!mission) return;
  context={missionId:mission.id,source:link.dataset.origin}; answers={};
  if (mission.segment) answers.segment=mission.segment;
  answers.need=mission.need; step=0; showStep(true);
  announce(`${mission.name} selecionada. Revise o segmento e continue.`);
});

function updateMedia() {
  const current=mediaViews.find(item=>item.key===view);
  $('#model-media').innerHTML=mediaMarkup(selected.media[view],{title:`${selected.name} · ${current.label}`});
  $('#media-caption').textContent=`${selected.name} · ${current.label} · ${mediaCaption(selected.media[view])}`;
  all('[data-view]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.view===view)));
}
function updateModel(product) {
  selected=product; view='exterior';
  $('#model-name').textContent=product.name;
  $('#model-contact-label').textContent=`Conversar sobre ${product.name}`;
  $('#model-text').textContent=product.text;
  $('#model-note').textContent=product.note||''; $('#model-note').hidden=!product.note;
  const technicalOpen=$('#model-technical details')?.open||false;
  $('#model-technical').innerHTML=technicalMarkup(product);
  $('#model-technical details').open=technicalOpen;
  all('[data-model]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.model===product.id)));
  updateMedia(); announce(`${product.name} selecionado. ${mediaCaption(product.media.exterior)}.`);
}
for (const button of all('[data-model]')) button.addEventListener('click',()=>updateModel(catalog.find(product=>product.id===button.dataset.model)));
for (const button of all('[data-view]')) button.addEventListener('click',()=>{view=button.dataset.view;updateMedia();announce(`${selected.name}: vista ${button.textContent} selecionada.`);});
for (const button of all('[data-filter]')) button.addEventListener('click',()=>{
  const category=button.dataset.filter;
  all('[data-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  const visible=catalog.filter(product=>category==='Todos'||product.category===category);
  all('[data-model]').forEach(item=>{item.hidden=!visible.some(product=>product.id===item.dataset.model);});
  if (!visible.some(product=>product.id===selected.id)) updateModel(visible[0]);
  announce(`${visible.length} ${visible.length===1?'família':'famílias'} no catálogo editorial.`);
});
$('#model-diagnostic').addEventListener('click',()=>{context={...context,modelId:selected.id};step=0;showStep(true);});

function openDialog(dialog) { lastFocus=document.activeElement;dialog.showModal(); }
for (const dialog of all('dialog')) dialog.addEventListener('close',()=>{if(lastFocus instanceof HTMLElement)lastFocus.focus();});
function contact(message) {
  $('#dialog-title').textContent=`Conversa com ${profile.name}`;
  $('#dialog-description').textContent='Seu resumo está pronto. Revise o texto antes de abrir o WhatsApp; o envio ao Rodrigo depende de você.';
  $('#contact-message').value=message;
  const url=authorizedManualWhatsApp()?whatsappUrl(channels.automotive.whatsapp,message):null;
  $('#dialog-whatsapp').hidden=!url;$('#dialog-whatsapp').removeAttribute('href');
  if(url)$('#dialog-whatsapp').href=url;
  $('#contact-gate').textContent=url?'Abrir o WhatsApp envia este texto para a plataforma externa. Você decide se o envia ao destinatário.':'Você pode copiar este resumo. Nenhuma mensagem é enviada automaticamente.';
  openDialog($('#contact-dialog'));
}
function automotiveMessage(extra={}) {
  const current={...context,...extra};
  const complete=fleetSummary(answers,current);
  if(complete)return complete;
  const selectedAnswers=steps.map(item=>({label:item.short,value:answers[item.key]})).filter(item=>item.value).map(item=>`${item.label}: ${item.value}`).join('\n');
  const details=[contextText(current),selectedAnswers?`Informações que já selecionei:\n${selectedAnswers}`:''].filter(Boolean).join('\n\n');
  return `Olá, ${profile.firstName}! Quero conversar sobre utilitários e frotas para minha operação.${details?`\n\n${details}`:''}\n\nPodemos avaliar as opções para a minha operação?`;
}
$('#direct-contact').addEventListener('click',()=>contact(automotiveMessage()));
$('#header-contact').addEventListener('click',event=>{event.preventDefault();contact(automotiveMessage());});
$('#mobile-header-contact').addEventListener('click',event=>{event.preventDefault();const menu=$('.mobile-menu');menu.open=false;menu.querySelector('summary').focus();contact(automotiveMessage());});
$('#hero-contact').addEventListener('click',event=>{event.preventDefault();contact(automotiveMessage());});
$('#fleet-quick-contact').addEventListener('click',()=>contact(automotiveMessage()));
for(const button of all('[data-connect-whatsapp]'))button.addEventListener('click',()=>contact(automotiveMessage()));
$('#fleet-contact').addEventListener('click',()=>{const summary=fleetSummary(answers,context);if(summary)contact(summary);});
$('#model-contact').addEventListener('click',()=>contact(automotiveMessage({modelId:selected.id})));
$('#dialog-close').addEventListener('click',()=>$('#contact-dialog').close());
$('#dialog-copy').addEventListener('click',async()=>{
  const ok=await copyText($('#contact-message').value,$('#contact-message'));
  announce(ok?'Mensagem copiada.':'Selecione e copie a mensagem manualmente.');
});
$('#save-contact').addEventListener('click',()=>{download(vcard(),'text/vcard;charset=utf-8',profile.downloadName);announce('Contato do Rodrigo salvo. Nenhuma mensagem foi enviada.');});
$('#share-profile').addEventListener('click',async()=>{
  const text=shareText();
  $('#share-fallback').value=text;$('#share-fallback').hidden=false;
  if(!publication.demo&&approvedPublicUrl()&&navigator.share){try{const url=approvedPublicUrl();await navigator.share({title:profile.name,text,...(url?{url}:{})});announce('Apresentação compartilhada.');return;}catch(error){if(error.name==='AbortError'){announce('Compartilhamento cancelado.');return;}}}
  const ok=await copyText(text,$('#share-fallback'));
  announce(ok?(approvedShareUrl()?'Apresentação e link copiados.':'Apresentação copiada.'):'Copie a apresentação no campo exibido.');
});
const menu=$('.mobile-menu');
for(const link of all('.mobile-menu a'))link.addEventListener('click',()=>{menu.open=false;});
menu.addEventListener('keydown',event=>{if(event.key==='Escape'){menu.open=false;menu.querySelector('summary').focus();}});
showStep();
