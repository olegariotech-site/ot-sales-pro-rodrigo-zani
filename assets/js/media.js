import {mediaSlots,approvedAsset} from './data/media.js';
import {esc} from './html.js';
import {profile} from './data/profile.js';
export function mediaMarkup(key,{title='',priority=false,assetOverride}={}) {
  const slot=mediaSlots[key];
  if(!slot)throw Error(`Unknown media slot: ${key}`);
  const asset=assetOverride===undefined?slot.asset:assetOverride;
  const image=approvedAsset(asset);
  const sources=items=>items.map(item=>`${esc(item.src)} ${item.width}w`).join(', ');
  const visual=image?`<picture><source media="(max-width:760px)" srcset="${sources(asset.mobile)}" sizes="${slot.ratio==='portrait'?'30vw':'100vw'}"><img src="${esc(asset.desktop.at(-1).src)}" srcset="${sources(asset.desktop)}" sizes="${slot.ratio==='portrait'?'240px':'(min-width:1100px) 55vw, 100vw'}" width="${asset.width}" height="${asset.height}" alt="${esc(asset.alt)}" loading="${priority?'eager':'lazy'}" decoding="async" ${priority?'fetchpriority="high"':''}></picture>`:
    `<div class="media-placeholder" aria-hidden="true"><span>${key==='portrait'?esc(profile.initials):key.startsWith('conversion.')?'APLICAÇÕES':key==='application'?'OPERAÇÃO':key==='hero'?'MOBILIDADE':'GARAGE'}</span><span class="placeholder-line"></span><span>${esc(title||slot.label)}</span><small>Imagem em aprovação</small></div>`;
  return `<figure class="media-slot ratio-${slot.ratio} fit-${slot.fit} position-${slot.position}" data-media-slot="${esc(key)}"><div class="media-frame">${visual}</div>${!image?`<figcaption class="sr-only">${esc(slot.label)}: espaço reservado para imagem autorizada.</figcaption>`:''}</figure>`;
}
