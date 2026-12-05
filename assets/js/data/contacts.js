// Actual pending addresses belong only in .local-review/connect-candidates.json.
const pending=(id,label,role,identified=true,optional=false)=>({id,label,role,identified,homologated:false,disclosureApproved:false,activationApproved:false,url:null,optional});
const automotive={...pending('whatsapp','WhatsApp','Atendimento automotivo'),whatsapp:null,numberConfirmed:true,confirmedAt:'2026-12-04'};
export const channels={automotive,ot:{whatsapp:null,disclosureApproved:false,activationApproved:false}};
export const connectChannels={
 whatsapp:automotive,
 linkedin:pending('linkedin','LinkedIn','Autoridade empresarial'),
 instagram:pending('instagram','Instagram','Relacionamento e presença comercial'),
 facebook:pending('facebook','Facebook','Relacionamento e presença comercial'),
 threads:pending('threads','Threads','Canal opcional em conferência',false,true),
};
export function validConnectURL(id,value){
 try{const u=new URL(value),hosts={whatsapp:'wa.me',linkedin:'www.linkedin.com',instagram:'www.instagram.com',facebook:'www.facebook.com',threads:'www.threads.net'};
 return u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.hash&&u.hostname===hosts[id]&&(id!=='whatsapp'||/^\/\d{10,15}$/.test(u.pathname));}catch{return false;}
}
export const authorizedConnect=channel=>Boolean(channel?.identified&&channel.homologated&&channel.disclosureApproved&&channel.activationApproved&&validConnectURL(channel.id,channel.url));
export const ot={name:'OLEGARIO TECH',approved:false,message:'Olá, Alexandre! Conheci o perfil do Rodrigo Zani e quero meu OT SALES PRO. Podemos conversar?'};
export function authorizedChannel(key,professionalConfirmed=false){
 const c=channels[key];
 return Boolean(c&&c.disclosureApproved&&c.activationApproved&&(key!=='automotive'||(c.identified&&c.homologated&&c.numberConfirmed&&professionalConfirmed))&&/^\d{10,15}$/.test(c.whatsapp||''));
}
