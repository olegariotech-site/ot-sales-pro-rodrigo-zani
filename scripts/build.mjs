import {mkdir,rm,cp,writeFile,readFile} from 'node:fs/promises';
import {hero,mission,fleet,garage,conversion,lower} from '../src/components/sections.js';
import {theme,profile,publication,channels} from '../assets/js/config.js';
import {mediaSlots,approvedAsset} from '../assets/js/data/media.js';
import {access} from 'node:fs/promises';
import {photography} from './photography.mjs';
import {deliveries} from '../src/components/deliveries.js';
import {prepareBranding} from './branding.mjs';
import {writeSocialPreview} from './social-preview.mjs';
import {prepareConnect} from './connect.mjs';
import {signatureIntro} from '../src/components/signature.js';
import {institutionalBody, institutionalPages, privacyNoticeMarkup} from '../src/components/institutional.js';
import {officialUrl, pageHead, profileStructuredData} from '../src/components/page-head.js';
const reviewLocal=process.argv.includes('--review-local');
const coreFiles=JSON.parse(await readFile('config/public-files.json','utf8'));
const moduleHints=coreFiles.filter(p=>p.endsWith('.js') && p !== 'assets/js/privacy-preferences.js').map(p=>`<link rel="modulepreload" href="./${p}">`).join('');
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
const homeHead=pageHead({
 title:`${profile.name} | Utilitários & Frotas`,
 description:`${profile.name}. Consultoria automotiva empresarial, utilitários e frotas.`,
 path:'/', icons:brand.icons, metadata:brand.metadata, assets:'./', allowIndex:!reviewLocal,
 extra:`<link rel="preload" href="./assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin>${moduleHints}${profileStructuredData()}<script type="module" src="./assets/js/app.js"></script>`,
});
const html=`${homeHead}<body data-build="${reviewLocal?'local-review':'public'}"><a class="skip-link" href="#conteudo">Pular para o conteúdo</a>${privacyNoticeMarkup()}${signatureIntro()}${hero()}${deliveries()}${mission()}${fleet()}${garage()}${conversion()}${lower()}</body></html>`;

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
for(const page of institutionalPages){
 const path=page.path.endsWith('/')?`${page.path.slice(1)}index.html`:page.path.slice(1);
 if(page.path.endsWith('/'))await mkdir(`${output}${page.path}`,{recursive:true});
 const head=pageHead({
  title:`${page.title} | ${profile.name}`, description:page.description, path:page.path,
  icons:brand.icons.replaceAll('href="./','href="/'),
  allowIndex:!reviewLocal&&!['/404.html','/preferencias/'].includes(page.path),
 });
 await writeFile(`${output}/${path}`,`${head}${institutionalBody(page)}</html>`);
}
const sitemapUrls=['/', '/privacidade/', '/cookies/', '/termos/'].map(path=>`  <url><loc>${officialUrl(path)}</loc></url>`);
await writeFile(`${output}/sitemap.xml`,`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join('\n')}\n</urlset>\n`);
// Keep crawling permitted so crawlers can see noindex. Advertise the sitemap only after approval.
const sitemapDirective=publication.indexable&&!reviewLocal?`Sitemap: ${officialUrl('/sitemap.xml')}\n`:'';
await writeFile(`${output}/robots.txt`,`User-agent: *\nDisallow:\n${sitemapDirective}`);
if(!reviewLocal)await writeFile(`${output}/CNAME`,`${new URL(publication.publicUrl).hostname}\n`);
await writeFile(`${output}/.nojekyll`,'');
if(reviewLocal)await writeSocialPreview(output,brand.manifest);
console.log(reviewLocal?'LOCAL REVIEW ONLY: .local-review/site (loopback, no publication rights).':'Public build: site/ (pending photographs and variants excluded).');
