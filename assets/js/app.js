import {profile,publication,steps,solutions,ot} from './config.js';
import {catalog} from './catalog.js';
import {fleetSummary,validChoice} from './fleet.js';
import {copyText,download,vcard,shareText,approvedUrl,whatsappUrl} from './share.js';
const $=selector=>document.querySelector(selector);
const announce=text=>{$('#announcement').textContent=text;};
let answers={},step=0,selected=catalog.find(p=>p.id==='master-furgao'),category='Todos',lastFocus=null;
function showStep(focus=false){
 $('#fleet-form').hidden=false;$('#fleet-result').hidden=true;$('#fleet-error').textContent='';
 const fieldset=document.createElement('fieldset');const legend=document.createElement('legend');legend.textContent=steps[step].question;fieldset.append(legend);
 for(const [i,value] of steps[step].options.entries()){
  const label=document.createElement('label');label.className='choice';const input=document.createElement('input');input.type='radio';input.name=steps[step].key;input.id=`fleet-${step}-${i}`;input.value=value;input.checked=answers[steps[step].key]===value;
  input.addEventListener('change',()=>{answers[steps[step].key]=value;$('#fleet-error').textContent='';});label.append(input,document.createTextNode(value));fieldset.append(label);
 }
 $('#fleet-step').replaceChildren(fieldset);$('#fleet-back').hidden=step===0;$('#fleet-next').firstChild.textContent=step===3?'Gerar meu resumo':'Continuar';
 document.querySelectorAll('[data-progress]').forEach((el,i)=>{if(i===step)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});
 if(focus){legend.tabIndex=-1;legend.focus();}
}
$('#fleet-form').addEventListener('submit',event=>{
 event.preventDefault();if(!validChoice(step,answers[steps[step].key])){$('#fleet-error').textContent='Escolha uma opção para continuar.';$('#fleet-step input').focus();return;}
 if(step<3){step++;showStep(true);return;}
 const summary=fleetSummary(answers);if(!summary)return;
 $('#fleet-form').hidden=true;$('#fleet-result').hidden=false;$('#fleet-summary').value=summary;$('#result-title').focus();announce('Resumo gerado. Nada foi enviado.');
});
$('#fleet-back').addEventListener('click',()=>{step=Math.max(0,step-1);showStep(true);});
$('#fleet-edit').addEventListener('click',()=>{step=0;showStep(true);});
$('#fleet-reset').addEventListener('click',()=>{answers={};step=0;$('#fleet-summary').value='';showStep(true);announce('Escolhas apagadas.');});
$('#copy-summary').addEventListener('click',async()=>{const ok=await copyText($('#fleet-summary').value,$('#fleet-summary'));announce(ok?'Resumo copiado.':'Selecione e copie o resumo manualmente.');});
for(const el of document.querySelectorAll('[data-solution]'))el.addEventListener('click',()=>{
 const solution=solutions[Number(el.dataset.solution)];answers={};if(solution[2])answers.segment=solution[2];answers.need=solution[3];step=0;showStep(true);announce('Necessidade selecionada. Revise o segmento e continue.');
});
function updateModel(product){
 selected=product;$('#model-name').textContent=product.name;$('#model-family').textContent=product.family;$('#model-text').textContent=product.text;$('#model-note').textContent=product.note||'';$('#model-note').hidden=!product.note;$('#model-source').href=product.source;
 document.querySelectorAll('[data-model]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.model===product.id)));
}
for(const button of document.querySelectorAll('[data-model]'))button.addEventListener('click',()=>updateModel(catalog.find(p=>p.id===button.dataset.model)));
for(const button of document.querySelectorAll('[data-filter]'))button.addEventListener('click',()=>{
 category=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 const visible=catalog.filter(p=>category==='Todos'||p.category===category);document.querySelectorAll('[data-model]').forEach(b=>b.hidden=!visible.some(p=>p.id===b.dataset.model));
 if(!visible.some(p=>p.id===selected.id))updateModel(visible[0]);announce(`${visible.length} ${visible.length===1?'modelo disponível':'modelos disponíveis'} no catálogo editorial.`);
});
function openDialog(dialog){lastFocus=document.activeElement;dialog.showModal();}
function closeDialog(dialog){dialog.close();}
for(const dialog of document.querySelectorAll('dialog'))dialog.addEventListener('close',()=>{if(lastFocus instanceof HTMLElement)lastFocus.focus();});
function contact(message,isOT=false){
 $('#dialog-title').textContent=isOT?'Seu próximo OT SALES PRO':`Conversa com ${profile.name}`;
 $('#dialog-description').textContent=isOT?'Canal comercial da OLEGARIO TECH, separado do atendimento automotivo. Módulo sujeito à aprovação do profissional.':'Revise sua mensagem. Contato e vínculo profissional aguardam confirmação final.';
 $('#contact-message').value=message;
 const allowed=isOT?ot.approved:(profile.confirmed&&profile.contact.approved);
 const url=allowed?whatsappUrl(isOT?ot.whatsapp:profile.contact.whatsapp,message):null;
 $('#dialog-whatsapp').hidden=!url;$('#dialog-whatsapp').removeAttribute('href');if(url)$('#dialog-whatsapp').href=url;
 $('#contact-gate').textContent=url?'Abrir o WhatsApp envia esta mensagem para a plataforma externa. Você decide se a envia ao destinatário.':'Envio externo bloqueado nesta demonstração. Nada é transmitido automaticamente.';
 openDialog($('#contact-dialog'));
}
$('#direct-contact').addEventListener('click',()=>contact(`Olá, ${profile.name.split(' ')[0]}! Conheci seu perfil e quero conversar sobre utilitários e frotas para minha operação.`));
$('#fleet-contact').addEventListener('click',()=>{const summary=fleetSummary(answers);if(summary)contact(summary);});
$('#model-contact').addEventListener('click',()=>contact(`Olá, ${profile.name.split(' ')[0]}! Quero conhecer as possibilidades da linha ${selected.name} para minha operação. Podemos confirmar versões e disponibilidade?`));
$('#ot-contact').addEventListener('click',()=>contact(ot.message,true));
$('#dialog-close').addEventListener('click',()=>closeDialog($('#contact-dialog')));
$('#dialog-copy').addEventListener('click',async()=>{const ok=await copyText($('#contact-message').value,$('#contact-message'));announce(ok?'Mensagem copiada.':'Selecione e copie a mensagem manualmente.');});
$('#save-contact').addEventListener('click',()=>{download(vcard(),'text/vcard;charset=utf-8','rodrigo-zani-demonstracao.vcf');announce('Cartão demonstrativo baixado. Telefone ainda não confirmado.');});
$('#share-profile').addEventListener('click',async()=>{
 const text=shareText();if(navigator.share){try{const url=approvedUrl(publication.publicUrl);await navigator.share({title:profile.name,text,...(url?{url}:{})});announce('Apresentação compartilhada.');return;}catch(error){if(error.name==='AbortError'){announce('Compartilhamento cancelado.');return;}}}
 const ok=await copyText(text,$('#share-fallback'));announce(ok?'Apresentação copiada. Endereço definitivo ainda não aprovado.':'Copie a apresentação no campo exibido.');
});
$('#privacy-button').addEventListener('click',()=>openDialog($('#privacy-dialog')));$('#privacy-close').addEventListener('click',()=>closeDialog($('#privacy-dialog')));
showStep();
