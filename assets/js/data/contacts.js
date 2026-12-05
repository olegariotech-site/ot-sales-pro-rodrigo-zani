// Navigation, contact disclosure and commercial activation have independent approvals.
const evidence='Direção OT, 05/12/2026: confirma consentimento do Rodrigo e autoriza divulgação dos perfis e contato manual. Sem envio automático.';
const pending=(id,label,role,identified=true,optional=false)=>({id,label,role,identified,homologated:false,disclosureApproved:false,navigationApproved:false,activationApproved:false,url:null,optional,authorizationEvidence:null});
const automotive={...pending('whatsapp','WhatsApp','Atendimento automotivo'),homologated:true,disclosureApproved:true,navigationApproved:true,activationApproved:true,manualContactApproved:true,url:'https://wa.me/5519992977109',whatsapp:'5519992977109',numberConfirmed:true,confirmedAt:'2026-12-05',authorizationScope:'user-initiated-only',authorizationEvidence:evidence};
const social=(id,label,role,url)=>({...pending(id,label,role),homologated:true,disclosureApproved:true,navigationApproved:true,url,authorizationScope:'profile-navigation-only',authorizationEvidence:evidence});
export const channels={automotive,ot:{whatsapp:null,disclosureApproved:false,activationApproved:false}};
export const connectChannels={whatsapp:automotive,
 linkedin:social('linkedin','LinkedIn','Autoridade empresarial','https://www.linkedin.com/in/rodrigo-zani-13b81084/'),
 instagram:social('instagram','Instagram','Presença profissional','https://www.instagram.com/rodrigo.zani/'),
 facebook:social('facebook','Facebook','Relacionamento','https://www.facebook.com/rodrigo.zani.54'),
 threads:pending('threads','Threads','Canal opcional em conferência',false,true),
};
export function validConnectURL(id,value){
 try{const u=new URL(value),hosts={whatsapp:'wa.me',linkedin:'www.linkedin.com',instagram:'www.instagram.com',facebook:'www.facebook.com',threads:'www.threads.net'};
 return u.protocol==='https:'&&!u.port&&!u.username&&!u.password&&!u.search&&!u.hash&&u.hostname===hosts[id]&&(id!=='whatsapp'||/^\/\d{10,15}$/.test(u.pathname));}catch{return false;}
}
export const authorizedNavigation=c=>Boolean(c?.identified&&c.homologated&&c.disclosureApproved&&c.navigationApproved&&c.authorizationEvidence&&validConnectURL(c.id,c.url));
export const authorizedManualWhatsApp=(c=channels.automotive)=>Boolean(authorizedNavigation(c)&&c.manualContactApproved&&c.activationApproved&&c.numberConfirmed&&/^\d{10,15}$/.test(c.whatsapp||'')&&new URL(c.url).pathname==='/'+c.whatsapp);
export const authorizedConnect=c=>Boolean(authorizedNavigation(c)&&c.activationApproved);
export const ot={name:'OLEGARIO TECH',approved:false,message:'Olá, Alexandre! Conheci o perfil do Rodrigo Zani e quero meu OT SALES PRO. Podemos conversar?'};
export function authorizedChannel(key){const c=channels[key];return key==='automotive'?authorizedManualWhatsApp(c):Boolean(c?.disclosureApproved&&c.activationApproved&&/^\d{10,15}$/.test(c.whatsapp||''));}
