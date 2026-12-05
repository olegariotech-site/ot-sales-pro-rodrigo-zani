import {mediaSlots,renderableAsset,mediaSource} from './data/media.js';
import {esc} from './html.js';
import {profile} from './data/profile.js';
export function mediaMarkup(key,{title='',priority=false,assetOverride,unavailable=false}={}) {
  const slot=mediaSlots[key];
  if(!slot)throw Error(`Unknown media slot: ${key}`);
  const asset=assetOverride===undefined?slot.asset:assetOverride;
  const image=renderableAsset(asset);
  const sources=items=>items.map(item=>`${esc(mediaSource(item.src))} ${item.width}w`).join(', ');
  const sizes=key==='portrait'?'(max-width:760px) 72px, 112px':key.startsWith('delivery.')?'(max-width:760px) 80vw, 320px':key==='hero'?'(max-width:760px) calc(100vw - 40px), (max-width:1439px) 52vw, 720px':'(max-width:760px) 90vw, 50vw';
  const garage=/^(master-|kangoo)/.test(key);
  const empty=garage?`<div class="media-placeholder editorial-empty"><span>${unavailable?'Imagem indisponível':'Vista em curadoria'}</span><p>${unavailable?'Selecione outra vista para continuar.':'A fotografia desta vista aguarda validação.'}</p></div>`:null;
  const visual=image?`<picture><source media="(max-width:760px)" srcset="${sources(asset.mobile)}" sizes="${sizes}"><img src="${esc(mediaSource(asset.desktop.at(-1).src))}" srcset="${sources(asset.desktop)}" sizes="${sizes}" width="${asset.width}" height="${asset.height}" alt="${esc(asset.alt)}" loading="${priority?'eager':'lazy'}" decoding="async" ${priority?`fetchpriority="${key==='hero'?'high':'auto'}"`:''}></picture>`:
    empty||`<div class="media-placeholder" aria-hidden="true"><span>${key==='portrait'?esc(profile.initials):key.startsWith('conversion.')?'APLICAÇÕES':key==='application'?'OPERAÇÃO':key==='hero'?'MOBILIDADE':'GARAGE'}</span><span class="placeholder-line"></span><span>${esc(title||slot.label)}</span><small>Imagem em aprovação</small></div>`;
  return `<figure class="media-slot ratio-${slot.ratio} fit-${slot.fit} position-${slot.position}${image?' has-image':''}" data-media-slot="${esc(key)}"><div class="media-frame">${visual}</div>${image?'<figcaption class="sr-only media-status"></figcaption>':`<figcaption class="sr-only">${esc(slot.label)}: espaço reservado para imagem autorizada.</figcaption>`}</figure>`;
}
// Capture covers initial and dynamically replaced garage pictures. Layout stays reserved.
export function installMediaFallback(root=document) {
 const recover=img=>{
  if(!(img instanceof HTMLImageElement))return;
  const brand=img.closest('[data-brand]');
  if(brand){brand.textContent=brand.dataset.brand;brand.classList.add('brand-fallback');return;}
  const figure=img.closest('[data-media-slot]');if(!figure)return;
  const garage=figure.closest('#model-media');
  figure.outerHTML=mediaMarkup(figure.dataset.mediaSlot,{assetOverride:null,unavailable:true});
  const caption=root.querySelector('#media-caption');
  if(caption && garage)caption.textContent='Imagem indisponível. Selecione outra vista para continuar.';
 };
 root.addEventListener('error',event=>recover(event.target),true);
 for(const img of root.querySelectorAll('.media-frame img,[data-brand] img'))if(img.complete&&!img.naturalWidth)recover(img);
}
