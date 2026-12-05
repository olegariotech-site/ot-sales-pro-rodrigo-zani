import {mkdir,rm,cp,writeFile} from 'node:fs/promises';
import {hero,mission,fleet,garage,conversion,lower} from '../src/components/sections.js';
import {theme,profile,publication,channels} from '../assets/js/config.js';
import {esc} from '../src/components/ui.js';
import {mediaSlots,approvedAsset} from '../assets/js/data/media.js';
import {access} from 'node:fs/promises';
for(const channel of Object.values(channels)) {
 if(channel.whatsapp && !channel.disclosureApproved) throw Error('Pending phone cannot be included in public assets.');
}
for(const slot of Object.values(mediaSlots)) {
 if(slot.asset?.approved) {
  if(!approvedAsset(slot.asset)) throw Error(`Invalid approved media: ${slot.key}`);
  for(const item of [...slot.asset.desktop,...slot.asset.mobile]) await access(item.src);
 }
}
const html=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="${publication.robots}"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><title>${esc(profile.name)} | Utilitários &amp; Frotas — Demonstração</title><meta name="description" content="Perfil demonstrativo de ${esc(profile.name)}. Consultoria automotiva empresarial, utilitários e frotas. Informações em confirmação."><meta name="theme-color" content="${theme.carbon}"><link rel="icon" href="./assets/favicon.svg" type="image/svg+xml"><link rel="preload" href="./assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="./assets/css/theme.css"><link rel="stylesheet" href="./assets/css/styles.css"><script type="module" src="./assets/js/app.js"></script></head><body><a class="skip-link" href="#conteudo">Pular para o conteúdo</a>${hero()}${mission()}${fleet()}${garage()}${conversion()}${lower()}</body></html>`;
await writeFile('assets/css/theme.css',`:root{${Object.entries(theme).map(([k,v])=>`--${k}:${v}`).join(';')}}\n`);
await writeFile('index.html',html);
await rm('site',{recursive:true,force:true});await mkdir('site',{recursive:true});await cp('assets','site/assets',{recursive:true});await writeFile('site/index.html',html);await writeFile('site/robots.txt','User-agent: *\nDisallow:\n');await writeFile('site/.nojekyll','');
console.log('Build: site/ contém apenas os arquivos públicos. Nenhum deploy executado.');
