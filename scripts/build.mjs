import {mkdir,rm,cp,writeFile,readFile} from 'node:fs/promises';
import {hero,mission,fleet,garage,conversion,lower} from '../src/components/sections.js';
import {theme,profile,publication,channels} from '../assets/js/config.js';
import {esc} from '../src/components/ui.js';
import {mediaSlots,approvedAsset} from '../assets/js/data/media.js';
import {access} from 'node:fs/promises';
import {photography} from './photography.mjs';
import {deliveries} from '../src/components/deliveries.js';
import {prepareBranding} from './branding.mjs';
import {writeSocialPreview} from './social-preview.mjs';
import {prepareConnect} from './connect.mjs';
const reviewLocal=process.argv.includes('--review-local');
const coreFiles=JSON.parse(await readFile('config/public-files.json','utf8'));
const moduleHints=coreFiles.filter(p=>p.endsWith('.js')).map(p=>`<link rel="modulepreload" href="./${p}">`).join('');
const output=reviewLocal?'.local-review/site':'site';
await rm(output,{recursive:true,force:true});
await mkdir(output,{recursive:true});
const {publicFiles,browserModule}=await photography({reviewLocal});
const brand=await prepareBranding({reviewLocal,output,publication});
await prepareConnect({reviewLocal});
for(const channel of Object.values(channels)) {
 if(channel.whatsapp && !channel.disclosureApproved) throw Error('Pending phone cannot be included in public assets.');
}
for(const slot of Object.values(mediaSlots)) {
 if(slot.asset?.approved) {
  if(!approvedAsset(slot.asset)) throw Error(`Invalid approved media: ${slot.key}`);
  for(const item of [...slot.asset.desktop,...slot.asset.mobile]) await access(item.src.startsWith('./assets/images/authorized/')?`.local-review/public-generated/${item.src.split('/').at(-1)}`:item.src);
 }
}
let html=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="${publication.robots}"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><title>${esc(profile.name)} | Utilitários &amp; Frotas — Demonstração</title><meta name="description" content="Perfil demonstrativo de ${esc(profile.name)}. Consultoria automotiva empresarial, utilitários e frotas. Informações em confirmação."><meta name="theme-color" content="${theme.carbon}">${brand.icons}${brand.metadata}<link rel="preload" href="./assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>${moduleHints}<link rel="stylesheet" href="./assets/css/styles.css"><script type="module" src="./assets/js/app.js"></script></head><body data-build="${reviewLocal?'local-review':'public'}"><a class="skip-link" href="#conteudo">Pular para o conteúdo</a>${hero()}${deliveries()}${mission()}${fleet()}${garage()}${conversion()}${lower()}</body></html>`;
if(reviewLocal)html=html.replace('Prévia de homologação · consultoria empresarial','Homologação local controlada');
await writeFile('assets/css/theme.css',`:root{${Object.entries(theme).map(([k,v])=>`--${k}:${v}`).join(';')}}\n`);
if(!reviewLocal)await writeFile('index.html',html);
// Copy core resources explicitly. Raw images, manifests, docs and local evidence never enter site/.
for(const path of coreFiles){await mkdir(`${output}/${path.slice(0,path.lastIndexOf('/'))}`,{recursive:true});await cp(path,`${output}/${path}`);}
await writeFile(`${output}/assets/css/styles.css`,(await readFile('assets/css/theme.css','utf8'))+(await readFile('assets/css/styles.css','utf8')));
for(const path of publicFiles){await mkdir(`${output}/${path.slice(0,path.lastIndexOf('/'))}`,{recursive:true});await cp(path.startsWith('assets/images/authorized/')?`.local-review/public-generated/${path.split('/').at(-1)}`:path,`${output}/${path}`);}
{
 const mediaPath=`${output}/assets/js/data/media.js`;
 await writeFile(mediaPath,(await readFile(mediaPath,'utf8'))+browserModule);
}
await writeFile(`${output}/index.html`,html);
await writeFile(`${output}/robots.txt`,'User-agent: *\nDisallow:\n');
await writeFile(`${output}/.nojekyll`,'');
if(reviewLocal)await writeSocialPreview(output,brand.manifest);
console.log(reviewLocal?'LOCAL REVIEW ONLY: .local-review/site (loopback, no publication rights).':'Public build: site/ (pending photographs and variants excluded).');
