import {branding} from '../data/branding.js';
import {profile} from '../../assets/js/config.js';
import {esc} from './ui.js';
export function brandMarkup({footer=false,intro=false,assetBase='./'}={}) {
 const logo=branding.logo;
 if(!logo)return `<span class="brand-text">${esc(profile.name)}</span>`;
 return `<span class="brand-mark" data-brand="${esc(profile.name)}"><img src="${esc(assetBase+logo.sources[0].src.slice(2))}" srcset="${logo.sources.map(s=>`${esc(assetBase+s.src.slice(2))} ${s.width}w`).join(', ')}" sizes="${intro?'(max-width:760px) 72vw, 440px':footer?'(max-width:760px) 176px, 208px':'(max-width:760px) 124px, 160px'}" width="${logo.width}" height="${logo.height}" alt="${esc(profile.name)} — Utilitários e Frotas" loading="${footer?'lazy':'eager'}" decoding="async"></span>`;
}
