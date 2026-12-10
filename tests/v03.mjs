import assert from 'node:assert/strict';
import {readFile,readdir,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {startServer} from '../scripts/serve.mjs';
import {launchOptions} from './browser.mjs';
import {publication} from '../assets/js/data/publication.js';
import {channels,connectChannels,authorizedConnect,authorizedNavigation,authorizedManualWhatsApp,ot} from '../assets/js/data/contacts.js';
import {catalog} from '../assets/js/catalog.js';
import {vcard,shareText,approvedPublicUrl,approvedShareUrl} from '../assets/js/share.js';
import {socialMetadata} from '../src/social.js';
import {disclosureScopeAllows} from '../scripts/branding.mjs';
const remote=process.argv.find(a=>a.startsWith('--url='))?.slice(6);
if(remote&&remote!==publication.publicUrl)throw Error('Only the approved public preview may be tested.');
const out=`../v030-evidence/${remote?'published':'local'}`;await mkdir(out,{recursive:true});
const checks=[],errors=[],network=[],popups=[],layouts=[],responses=[],images=[];
const check=(name,value)=>{assert.ok(value,name);checks.push(name);};
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const list=async dir=>{const paths=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=`${dir}/${e.name}`;paths.push(...e.isDirectory()?await list(p):[p]);}return paths.sort();};
const photography=JSON.parse(await readFile('config/photography.json','utf8'));
const branding=JSON.parse(await readFile('config/branding-social.json','utf8'));
check('35 original assets remain intact',[...photography.assets,...branding.assets].every(a=>a.sha256)&&photography.assets.length+branding.assets.length===35);
for(const a of [...photography.assets,...branding.assets])check(`source SHA-256 ${a.path}`,digest(await readFile(a.path))===a.sha256);
check('preview release has 21 manufacturer references and four direction-authorized deliveries',photography.assets.filter(a=>a.previewRelease?.kind==='manufacturer-reference').length===21&&photography.assets.filter(a=>a.previewRelease?.kind==='delivery-authorized').length===4&&photography.assets.filter(a=>a.publicationApproved).length===2&&branding.assets.filter(a=>a.publicationApproved).length===5&&photography.renaultDeclaration.formalRenaultAuthorization===false);
check('preview authorization cannot authorize a final commercial release',disclosureScopeAllows(branding.identity,publication)&&!disclosureScopeAllows(branding.identity,{...publication,demo:false}));
check('two incorrect original interior assets remain excluded',photography.assets.filter(a=>a.status==='blocked').length===2);
check('three profiles allow navigation without commercial activation',['linkedin','instagram','facebook'].every(id=>authorizedNavigation(connectChannels[id])&&!connectChannels[id].activationApproved));
check('manual WhatsApp approved independently of OT',authorizedManualWhatsApp()&&!channels.ot.whatsapp&&!channels.ot.activationApproved);
check('Threads remains unapproved',!authorizedNavigation(connectChannels.threads)&&connectChannels.threads.url===null);
for(const flag of ['identified','homologated','disclosureApproved','navigationApproved'])check('missing '+flag+' blocks profile navigation',!authorizedNavigation({...connectChannels.linkedin,[flag]:false}));
check('missing manual contact approval blocks WhatsApp',!authorizedManualWhatsApp({...channels.automotive,manualContactApproved:false}));
check('official address is canonical while the preview media scope stays active',publication.publicUrl==='https://rodrigozani.com.br/'&&publication.publicUrlApproved&&publication.demo&&!approvedPublicUrl());
check('share and vCard use the official domain',approvedShareUrl()===publication.publicUrl&&shareText().includes(publication.publicUrl)&&vcard().includes('URL:'+publication.publicUrl)&&vcard().includes('TEL;TYPE=CELL:+'+channels.automotive.whatsapp));
check('OT cover metadata present for the direction-approved preview',(socialMetadata(branding,publication).match(/<meta /g)||[]).length===13);
const fixture=structuredClone(branding);fixture.identity={disclosureApproved:true,authorizationEvidence:'Synthetic unit fixture only'};fixture.social.metadataApproved=true;const cover=fixture.assets.find(a=>a.id==='social-cover');cover.publicationApproved=true;cover.authorizationEvidence='Synthetic unit fixture only';
const metadata=socialMetadata(fixture,publication);
check('13 static OG/Twitter fields prepared for the official domain',(metadata.match(/<meta /g)||[]).length===13&&metadata.includes('content="'+publication.publicUrl+'"')&&metadata.includes('https://rodrigozani.com.br/assets/images/social/rodrigo-zani-og-cover.jpg'));
const scopedFixture=structuredClone(fixture);scopedFixture.identity.authorizationScope='public-preview-only';check('preview-only identity cannot release commercial Open Graph',socialMetadata(scopedFixture,{...publication,demo:false,publicUrl:'https://example.invalid/',publicUrlApproved:true})==='');
check('cover contract remains JPEG 1200x630',cover.format==='JPEG'&&cover.width===1200&&cover.height===630);
const core=JSON.parse(await readFile('config/public-files.json','utf8'));const files=await list('site');
const portraitFiles=Object.values(JSON.parse(await readFile('.local-review/public-variants.json','utf8'))).flat().map(v=>v.src.slice(2));
const heroFiles=JSON.parse(await readFile('.local-review/hero-variants.json','utf8')).map(v=>v.src.slice(2));
const releaseFiles=photography.assets.filter(a=>a.previewRelease&&a.path!=='assets/images/hero/renault-master-hero.webp').map(a=>a.previewRelease.path);
const brandFiles=['assets/images/social/rodrigo-zani-og-cover.jpg',...(JSON.parse(await readFile('.local-review/branding-generated/variants.json','utf8'))).map(v=>v.src.slice(2)),'assets/images/branding/review/rodrigo-zani-favicon-64.png','assets/images/branding/review/rodrigo-zani-favicon.ico'];
check('public output is the explicit allowlist',JSON.stringify(files.map(p=>p.slice(5)))===JSON.stringify([...core,...brandFiles,...portraitFiles,...releaseFiles,...heroFiles,'index.html','robots.txt','sitemap.xml','CNAME','404.html','privacidade/index.html','cookies/index.html','termos/index.html','preferencias/index.html','.nojekyll'].sort()));
const allText=(await Promise.all(files.filter(p=>!/\.(woff2|png|ico|webp|jpg)$/.test(p)).map(p=>readFile(p,'utf8')))).join('\n');
check('pending Threads excluded from public payload',connectChannels.threads.url===null&&!allText.includes('https://www.threads.net/'));
check('legacy host and private candidates are excluded',!allText.includes('github.io/ot-sales-pro-rodrigo-zani/')&&!allText.includes('domainIntent'));
check('no unapproved visual or private material in public output',files.filter(p=>p.includes('/images/')).every(p=>[...brandFiles,...portraitFiles,...releaseFiles,...heroFiles,'assets/images/ui/whatsapp.svg','assets/images/ui/olegario-tech-monograma-ot.webp'].includes(p.slice(5)))&&!files.some(p=>p.includes('.local-review')||p.includes('/docs/')));
const local=remote?null:await startServer();const review=remote?null:await startServer(0,{reviewLocal:true});
const url=remote||local.url;const options=await launchOptions({remote:Boolean(remote)});const browser=await chromium.launch(options);
try{
 const ctx=await browser.newContext({...(options.proxy?{proxy:options.proxy}:{}),viewport:{width:1440,height:1000},reducedMotion:'reduce'});
 const allowed=new Set([new URL(url).origin,...(review?[new URL(review.url).origin]:[])]);
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(['http:','https:'].includes(u.protocol)&&!allowed.has(u.origin)){network.push(u.href);return r.abort();}return r.continue();});
 // Legacy regression represents a visitor who has already read the notice; fresh visits are tested in v041.
 await ctx.addInitScript(()=>{try{localStorage.setItem('ot-rz:privacy-notice:v1','1');}catch{}});
 await ctx.addInitScript(()=>{window.__copies=[];window.__nativeShares=[];Object.defineProperty(navigator,'share',{configurable:true,value:async x=>window.__nativeShares.push(x)});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async s=>window.__copies.push(s)}});window.open=()=>{throw Error('External app or popup attempted');};});
 const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('popup',x=>{popups.push('unexpected');x.close();});
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 for(const file of files){const path=file.slice(5),r=await ctx.request.get(new URL(path,url).href);check(`HTTP 200 and SHA-256 ${path}`,r.status()===200&&digest(await r.body())===digest(await readFile(file)));responses.push({path,status:r.status(),sha256:digest(await r.body())});}
 await p.goto(url);await p.locator('#fleet-step input').first().waitFor();
 check('correct public page identity',p.url()===url&&(await p.title()).includes('Rodrigo Zani')&&await p.locator('body').getAttribute('data-build')==='public');
 check('noindex and nofollow retained',await p.locator('meta[name=robots]').getAttribute('content')==='noindex, nofollow');
 check('static OG/Twitter present',await p.locator('meta[property^="og:"],meta[name^="twitter:"]').count()===13);
 check('portrait, hero and application are shown publicly',await p.locator('[data-media-slot=portrait] img').count()===1&&await p.locator('[data-media-slot=hero] img').count()===1&&await p.locator('[data-media-slot=application] img').count()===1);
check('customer presentation contains no edition strip',await p.locator('.edition-bar').count()===0);
check('customer presentation contains no administrative channel states',await p.locator('.connect-detail,.connect-address').count()===0);
check('four real delivery records rendered',await p.locator('#entregas article img').count()===4);for(const im of await p.locator('#entregas article img').all())check('delivery uses approved preview copy',(await im.getAttribute('src')).includes('/preview/')&&(await im.getAttribute('src')) .match(/-(autorizada|placa)\.webp$/));
check('one render-blocking stylesheet and 16 native module hints',await p.locator('link[rel=stylesheet]').count()===1&&await p.locator('link[rel=modulepreload]').count()===16);
check('authorized RZ mark in header and footer',await p.locator('[data-brand] img').count()===3);
for(const img of await p.locator('[data-brand] img').all())await img.evaluate(i=>{i.loading='eager';return i.decode();});
check('personalized PNG and ICO icons present',await p.locator('link[rel=icon][type=\"image/png\"]').count()===1&&await p.locator('link[rel=icon][type=\"image/x-icon\"]').count()===1);
 for(const model of catalog){await p.locator('[data-filter="Todos"]').click();await p.locator(`[data-model="${model.id}"]`).click();check(`technical panel tracks ${model.id}`,await p.locator('#model-technical details').getAttribute('data-technical-model')===model.id);for(const view of['exterior','gallery','interior']){await p.locator(`[data-view="${view}"]`).click();check(`safe public view ${model.id}.${view}`,await p.locator('#model-media [data-media-slot]').getAttribute('data-media-slot')===model.id+'.'+view&&await p.locator('#model-media img').count()===1);const image=p.locator('#model-media img');await image.evaluate(i=>{i.loading='eager';return i.decode();});const decoded=await image.evaluate(i=>({src:i.currentSrc,width:i.naturalWidth,height:i.naturalHeight}));check(`photograph decodes ${model.id}.${view}`,decoded.width>0&&decoded.height>0);images.push({slot:model.id+'.'+view,...decoded});const ref=photography.referenceViews.some(x=>x.slot===model.id+'.'+view);check(`reference explicitly marked ${model.id}.${view}`,await p.locator('#model-media .is-reference').count()===(ref?1:0));}}
 for(const[filter,count]of[['Carga',5],['Passageiros',1],['Elétrico',1],['Todos',7]]){await p.locator(`[data-filter="${filter}"]`).click();check(`filter ${filter}`,await p.locator('[data-model]:visible').count()===count);}
 await p.locator('#solucoes [data-mission="logistica"]').click();for(let i=0;i<4;i++){if(!(await p.locator('#fleet-step input:checked').count()))await p.locator('#fleet-step input').first().check();await p.locator('#fleet-next').click();}
 const summary=await p.locator('#fleet-summary').inputValue();await p.locator('#fleet-contact').click();const draft=new URL(await p.locator('#dialog-whatsapp').getAttribute('href'));check('diagnostic reaches authorized reviewed WhatsApp draft',(await p.locator('#contact-message').inputValue())===summary&&draft.hostname==='wa.me'&&draft.pathname==='/'+channels.automotive.whatsapp&&draft.searchParams.get('text')===summary);await p.keyboard.press('Escape');
 await p.locator('[data-connect-whatsapp]').click();check('footer retains automotive context',await p.locator('#contact-message').inputValue()===summary);await p.keyboard.press('Escape');
 check('OT sales offer removed, institutional credit retained',await p.locator('#ot-contact,.ot-conversion').count()===0&&await p.locator('#ot-brand-credit').count()===1);
 await p.evaluate(()=>{window.__outbound=[];document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a&&/^https?:/.test(a.href)&&new URL(a.href).origin!==location.origin){window.__outbound.push({href:a.href,blocked:e.defaultPrevented});e.preventDefault();}},false);});
 await p.locator('#hero-contact').click();
 const heroDraft=new URL(await p.locator('#dialog-whatsapp').getAttribute('href'));
 check('hero primary CTA opens a prepared WhatsApp conversation',await p.locator('#contact-dialog').isVisible()&&heroDraft.hostname==='wa.me'&&heroDraft.pathname==='/'+channels.automotive.whatsapp&&decodeURIComponent(heroDraft.searchParams.get('text')).includes('Olá, Rodrigo'));
 await p.locator('#dialog-whatsapp').click();check('hero WhatsApp action remains user-initiated and test-intercepted',await p.evaluate(()=>window.__outbound.at(-1)?.blocked===false));await p.keyboard.press('Escape');
 await p.locator('#header-contact').click();check('desktop header contact opens the prepared conversation',await p.locator('#contact-dialog').isVisible());await p.keyboard.press('Escape');
 await p.locator('[data-model="kangoo"]').click();check('model CTA label follows the selected model',await p.locator('#model-contact-label').innerText()==='Conversar sobre Kangoo');
 await p.locator('#model-contact').click();check('model CTA includes the selected model in the message',(await p.locator('#contact-message').inputValue()).includes('Modelo de interesse: Kangoo'));await p.keyboard.press('Escape');
 await p.locator('#solucoes [data-mission="logistica"]').click();await p.locator('#fleet-quick-contact').click();
 const quickDraft=new URL(await p.locator('#dialog-whatsapp').getAttribute('href'));
 check('fleet quick-contact bypasses all four questions and preserves mission context',await p.locator('#contact-dialog').isVisible()&&decodeURIComponent(quickDraft.searchParams.get('text')).includes('Logística e distribuição'));
 const quickMessage=decodeURIComponent(quickDraft.searchParams.get('text'));
 check('quick-contact preserves partial answers already selected',quickMessage.includes('Segmento: Logística e distribuição')&&quickMessage.includes('Necessidade: Transportar cargas'));
 check('fleet quick-contact prepares the approved Rodrigo number',quickDraft.hostname==='wa.me'&&quickDraft.pathname==='/'+channels.automotive.whatsapp);
 await p.keyboard.press('Escape');
 await p.locator('#solucoes [data-mission="logistica"]').click();for(let i=0;i<4;i++){if(!(await p.locator('#fleet-step input:checked').count()))await p.locator('#fleet-step input').first().check();await p.locator('#fleet-next').click();}
 check('original completed diagnostic context restored after quick-contact test',await p.locator('#fleet-summary').inputValue()===summary);
 for(const id of ['linkedin','instagram','facebook']){const link=p.locator(`#atendimento [data-connect="${id}"]`);check('functional accessible profile '+id,await link.getAttribute('href')===connectChannels[id].url&&await link.getAttribute('target')==='_blank'&&(await link.getAttribute('rel')).includes('noopener')&&(await link.getAttribute('aria-label')).includes('nova aba'));await link.click();check('explicit profile navigation accepted without opening external service '+id,await p.evaluate(()=>window.__outbound.at(-1)?.blocked===false));}
 check('floating WhatsApp uses authorized direct destination',new URL(await p.locator('#floating-whatsapp').getAttribute('href')).pathname==='/'+channels.automotive.whatsapp&&new URL(await p.locator('#floating-whatsapp').getAttribute('href')).searchParams.get('text')===summary);check('floating WhatsApp remains fixed',await p.locator('#floating-whatsapp').evaluate(a=>getComputedStyle(a).position==='fixed'));await p.locator('#floating-whatsapp').click();check('direct WhatsApp navigation accepted without real transmission',await p.evaluate(()=>window.__outbound.at(-1)?.blocked===false));check('official OT credit present',await p.locator('#ot-brand-credit img').getAttribute('src')==='./assets/images/ui/olegario-tech-monograma-ot.webp');
 await p.locator('#direct-contact').click();await p.locator('#dialog-whatsapp').click();check('reviewed WhatsApp click accepted without real transmission',await p.evaluate(()=>window.__outbound.at(-1)?.blocked===false));await p.keyboard.press('Escape');
 await p.evaluate(()=>{const a=document.createElement('a');a.id='unapproved-test';a.href='https://example.invalid/blocked';a.textContent='probe';document.body.append(a);});await p.locator('#unapproved-test').click();check('unapproved external destination blocked',await p.evaluate(()=>window.__outbound.at(-1)?.blocked===true));await p.locator('#unapproved-test').evaluate(a=>a.remove());
 await p.locator('#share-profile').click();check('share copies official URL without native transmission',(await p.locator('#share-fallback').inputValue()).includes(publication.publicUrl)&&await p.evaluate(()=>window.__nativeShares.length===0&&window.__copies.at(-1).includes('https://rodrigozani.com.br/')));
 const pending=p.waitForEvent('download');await p.locator('#save-contact').click();const card=await readFile(await(await pending).path(),'utf8');check('download vCard contains authorized phone and official URL',card.includes('URL:'+publication.publicUrl)&&card.includes('TEL;TYPE=CELL:+'+channels.automotive.whatsapp));
 await p.locator('#aplicacoes [data-mission="refrigerado"]').click();check('conversion still seeds commercial diagnosis',(await p.locator('#fleet-context-text').innerText()).includes('Transporte refrigerado'));
 for(const width of[320,390,430,640,768,900,1024,1280,1440]){await p.setViewportSize({width,height:width===1440?1000:844});await p.goto(url);await p.evaluate(()=>document.fonts.ready);check(`no overflow ${width}`,await p.evaluate(()=>document.documentElement.scrollWidth===innerWidth));const axe=await new AxeBuilder({page:p}).analyze();check(`zero axe violations ${width}`,axe.violations.length===0);layouts.push({width,axeViolations:axe.violations.length});if(width===390||width===1440){await p.evaluate(async()=>{await Promise.all([...document.images].filter(i=>!i.closest('#signature-intro')).map(i=>{i.loading='eager';return i.decode();}));});await p.locator('#inicio').screenshot({path:`${out}/hero-section-${width}.png`});await p.locator('.footer').screenshot({path:`${out}/footer-${width}.png`});await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:`${out}/hero-${width}.png`});await p.screenshot({path:`${out}/full-${width}.png`,fullPage:true});await p.locator('#atendimento').screenshot({path:`${out}/connect-${width}.png`});}if(width===390){await p.locator('.mobile-menu summary').press('Enter');check('mobile menu visible',await p.locator('.mobile-menu nav').isVisible());await p.locator('.mobile-menu a[href="#garage"]').click();check('mobile menu closes after navigation',await p.locator('.mobile-menu').getAttribute('open')===null);await p.locator('.mobile-menu summary').press('Enter');await p.locator('#mobile-header-contact').click();check('mobile header contact opens prepared conversation and closes menu',await p.locator('#contact-dialog').isVisible()&&await p.locator('.mobile-menu').getAttribute('open')===null);await p.keyboard.press('Escape');}}
 check('zero JavaScript or console errors',errors.length===0);check('no real external transmission or popup',network.length===0&&popups.length===0);
 await writeFile(`${out}/acceptance.json`,JSON.stringify({version:publication.version,target:url,mode:remote?'published':'local',measuredAt:new Date().toISOString(),browser:await browser.version(),passed:checks.length,checks,responses,images,layouts,errors,network,popups,limitations:'Chromium158 Linux, no physical device. Browser extension failed local loopback with net::ERR_CONNECTION_REFUSED. Native share/clipboard instrumented; outbound clicks observed then cancelled before navigation. Approved profile/WhatsApp links never opened during tests.'},null,2));
 console.log(JSON.stringify({mode:remote?'published':'local',passed:checks.length,errors,external:network,popups,layouts}));
}finally{await browser.close();local?.server.close();review?.server.close();}
