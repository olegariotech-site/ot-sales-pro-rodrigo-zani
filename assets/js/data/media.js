// Replace a slot with local approved media. Unapproved paths are never rendered.
// assets: { approved:true, alt:'...', desktop:[{src:'./assets/images/name-900.webp',width:900}], mobile:[...], width:1800, height:1125 }
const slot = (key,label,ratio,desktop,mobile,fit='cover',position='center') => ({
  key,label,ratio,desktop,mobile,fit,position,asset:null,
});
export const mediaSlots = {
  hero:slot('hero','Hero automotivo','landscape',[1920,1200],[960,600]),
  portrait:slot('portrait','Retrato profissional','portrait',[900,1200],[600,800],'cover','top'),
  application:slot('application','Aplicação profissional','landscape',[1440,900],[960,600]),
};
// Only the isolated local build changes this constant. No runtime URL/storage switch.
export const mediaPolicy = {localReview:false};
// Populated only inside the private offline presentation, never in the public build.
export const mediaResources={};
export const mediaSource=path=>mediaResources[path]||path;
for(const id of ['01','02','03','04']) mediaSlots[`delivery.${id}`]=slot(`delivery.${id}`,'Registro de entrega','delivery',[1080,1350],[600,750],'contain');
for (const id of ['master-pro','master-furgao','master-vitre','master-minibus','master-chassi','kangoo','kangoo-e-tech']) {
  mediaSlots[`${id}.exterior`]=slot(`${id}.exterior`,'Exterior do veículo','landscape',[1800,1125],[960,600],'contain');
  mediaSlots[`${id}.gallery`]=slot(`${id}.gallery`,'Galeria do veículo','landscape',[1800,1125],[960,600]);
  mediaSlots[`${id}.interior`]=slot(`${id}.interior`,'Interior do veículo','landscape',[1800,1125],[960,600]);
}
for(const id of ['refrigerado','oficina','comercio','especiais'])mediaSlots[`conversion.${id}`]=slot(`conversion.${id}`,'Transformação em análise','application',[1440,960],[900,600]);
export const mediaViews = [
  {key:'exterior',label:'Exterior'}, {key:'gallery',label:'Galeria'}, {key:'interior',label:'Interior'},
];
export function localMediaPath(path) {
  return typeof path === 'string' && /^\.\/assets\/images\/[a-zA-Z0-9/_-]+\.(webp|avif|jpg|jpeg|png)$/.test(path) && !path.includes('..');
}
function validAsset(asset) {
  const validSet = items => Array.isArray(items) && items.length > 0 && items.every(item => localMediaPath(item.src) && Number.isInteger(item.width) && item.width > 0);
  return Boolean(asset && typeof asset.alt === 'string' && asset.alt.trim() &&
    Number.isInteger(asset.width) && asset.width > 0 && Number.isInteger(asset.height) && asset.height > 0 && validSet(asset.desktop) && validSet(asset.mobile));
}
export const approvedAsset = asset => Boolean(asset?.approved===true && validAsset(asset));
export const renderableAsset = asset => approvedAsset(asset) || Boolean(mediaPolicy.localReview && asset?.reviewOnly===true && asset?.publicationApproved===false && validAsset(asset));
export function mediaCaption(key) {
 const slot=mediaSlots[key];
 if(renderableAsset(slot?.asset)) return slot.asset.reviewOnly ? 'prévia local · direitos pendentes' : (slot.asset.sourceNote||'fotografia autorizada');
 return slot?.reviewNote || 'imagem em aprovação';
}
