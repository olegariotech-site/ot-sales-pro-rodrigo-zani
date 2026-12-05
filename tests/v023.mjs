import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {startServer} from '../scripts/serve.mjs';
import {launchOptions} from './browser.mjs';
import {publication,profile,channels,ot} from '../assets/js/config.js';
import {socialMetadata,publicationURL} from '../src/social.js';
const manifest=JSON.parse(await readFile('config/branding-social.json','utf8'));
const photos=JSON.parse(await readFile('config/photography.json','utf8'));
const out='../v023-evidence/after';await mkdir(out,{recursive:true});
const checks=[],errors=[],external=[],httpErrors=[],layouts=[];let intentionalFailure=false;
const check=(name,ok)=>{assert.ok(ok,name);checks.push(name);};
check('separate inventories: 30 photographs and five brand/social originals',photos.assets.length===30&&manifest.assets.length===5);
for(const a of [...photos.assets,...manifest.assets])check(`source SHA-256 intact: ${a.path}`,createHash('sha256').update(await readFile(a.path)).digest('hex')===a.sha256);
check('all commercial authorizations remain pending',[...photos.assets,...manifest.assets].every(a=>a.publicationApproved===false&&!a.authorizationEvidence));
const png=await readFile('assets/images/branding/rodrigo-zani-logo-transparent.png');check('transparent source has PNG signature and RGBA color type',png.subarray(0,8).toString('hex')==='89504e470d0a1a0a'&&png[25]===6&&manifest.assets.find(a=>a.id==='logo-transparent').transparentPixels>0);
const jpeg=await readFile('assets/images/social/rodrigo-zani-og-cover.jpg');check('social cover JPEG signature and measured 1200x630',jpeg[0]===255&&jpeg[1]===216&&manifest.assets.find(a=>a.id==='social-cover').width===1200&&manifest.assets.find(a=>a.id==='social-cover').height===630);
const ico=await readFile('assets/images/branding/rodrigo-zani-favicon.ico');check('ICO original valid with six frames',ico.readUInt16LE(0)===0&&ico.readUInt16LE(2)===1&&ico.readUInt16LE(4)===6);
check('social provenance is explicitly AI assisted, non-documentary',manifest.social.aiAssisted&&manifest.social.documentary===false);
check('no definitive URL configured or approved',publication.publicUrl===null&&!publication.publicUrlApproved);
check('all pending social metadata blocked',socialMetadata(manifest,publication)==='');
const approved=structuredClone(manifest);approved.identity={disclosureApproved:true,authorizationEvidence:'TEST ONLY'};approved.social.metadataApproved=true;const cover=approved.assets.find(a=>a.id==='social-cover');cover.publicationApproved=true;cover.authorizationEvidence='TEST ONLY';
const testPublication={publicUrl:'https://example.invalid/ot-sales-pro-rodrigo-zani/',publicUrlApproved:true};
check('identity approval alone does not release social metadata',socialMetadata({...manifest,identity:approved.identity},testPublication)==='');
check('missing public URL approval blocks complete asset approval',socialMetadata(approved,{...testPublication,publicUrlApproved:false})==='');
check('missing cover authorization blocks metadata',socialMetadata({...approved,assets:approved.assets.map(a=>a.id==='social-cover'?{...a,authorizationEvidence:null}:a)},testPublication)==='');
for(const url of ['http://example.invalid/','https://u:p@example.invalid/','javascript:alert(1)','https://example.invalid/?token=abc','https://example.invalid/#fragment'])check(`reject unsafe publication URL ${url}`,!publicationURL(url)&&socialMetadata(approved,{publicUrl:url,publicUrlApproved:true})==='');
check('HTTPS subdirectory preserved',publicationURL(testPublication.publicUrl).href===testPublication.publicUrl);
const fixture=structuredClone(approved);fixture.social.title='A < B & C';check('metadata values escaped',socialMetadata(fixture,testPublication).includes('A &lt; B &amp; C'));
const list=async dir=>{const files=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=`${dir}/${e.name}`;files.push(...e.isDirectory()?await list(p):[p]);}return files;};
const core=JSON.parse(await readFile('config/public-files.json','utf8'));const payload=await list('site');check('public output exactly matches explicit core file list',JSON.stringify(payload.map(p=>p.slice(5)).sort())===JSON.stringify([...core,'index.html','robots.txt','.nojekyll'].sort()));
const publicHtml=await readFile('site/index.html','utf8');check('no public OG or Twitter candidate metadata',!/property="og:|name="twitter:/.test(publicHtml));check('no new candidate paths or reserved test URL in public HTML',!publicHtml.includes('images/branding/')&&!publicHtml.includes('images/social/')&&!publicHtml.includes('example.invalid'));
const pub=await startServer();const local=await startServer(0,{reviewLocal:true});const b=await chromium.launch(await launchOptions());
try{
 check('public and review servers remain loopback only',pub.server.address().address==='127.0.0.1'&&local.server.address().address==='127.0.0.1');
 const ctx=await b.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
 await ctx.route('**/*',r=>{if(![new URL(pub.url).origin,new URL(local.url).origin].includes(new URL(r.request().url()).origin)){external.push(r.request().url());return r.abort();}return r.continue();});
 await ctx.addInitScript(()=>{Object.defineProperty(navigator,'share',{value:async()=>{},configurable:true});Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{}},configurable:true});});
 const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&!intentionalFailure)httpErrors.push({url:r.url(),status:r.status()});});
 await page.goto(pub.url+'?review=true&branding=true');check('public text signature fallback, no generic square or images',await page.locator('.brand-square').count()===0&&await page.locator('.wordmark img,.footer-brand img').count()===0&&(await page.locator('.wordmark').textContent()).trim()==='Rodrigo Zani');
 for(const path of [...manifest.assets.map(a=>a.path),'social-preview.html','social-metadata-fixture.html'])check(`public candidate unavailable: ${path}`,(await page.request.get(pub.url+path)).status()===404);
 await page.goto(local.url);check('page identity and readable content',(await page.title()).includes('Rodrigo Zani')&&await page.locator('h1').isVisible());check('no public social metadata in main review page while gates closed',await page.locator('meta[property^="og:"],meta[name^="twitter:"]').count()===0);
 const iconLinks=await page.locator('link[rel=icon]').evaluateAll(a=>a.map(e=>({href:e.getAttribute('href'),type:e.type,sizes:e.sizes.value})));
 check('both PNG and ICO references emitted',iconLinks.length===2&&iconLinks.some(i=>i.type==='image/png')&&iconLinks.some(i=>i.type==='image/x-icon'));
 for(const icon of iconLinks){const res=await page.request.get(new URL(icon.href,local.url).href);check(`favicon HTTP and MIME ${icon.type}`,res.status()===200&&res.headers()['content-type']===icon.type);check(`favicon relative subdirectory path ${icon.type}`,icon.href.startsWith('./assets/images/branding/review/')&&new URL(icon.href,local.url).pathname.startsWith(publication.expectedBase));}
 for(const width of[320,390,768,1024,1440]){
  await page.setViewportSize({width,height:width===1440?1000:844});await page.goto(local.url);await page.evaluate(()=>document.fonts.ready);await page.locator('.wordmark img').evaluate(i=>i.decode());
  const logo=await page.locator('.wordmark img').evaluate(i=>{const r=i.getBoundingClientRect();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);return{src:i.currentSrc,naturalWidth:i.naturalWidth,bytesWidth:r.width,width:r.width,height:r.height,alpha:c.getContext('2d').getImageData(0,0,1,1).data[3]};});
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);const axe=await new AxeBuilder({page}).analyze();
  check(`no overflow ${width}`,!overflow);check(`axe zero violations ${width}`,axe.violations.length===0||(console.log(JSON.stringify(axe.violations)),false));check(`light responsive transparent logo ${width}`,logo.src.includes('rodrigo-zani-logo-')&&logo.src.endsWith('.webp')&&logo.naturalWidth<=624&&logo.alpha===0);check(`logo proportion preserved ${width}`,Math.abs(logo.width/logo.height-1146/580)<.02);
  check(`Signature Yellow headline ${width}`,await page.locator('h1 em').evaluate(e=>getComputedStyle(e).color==='rgb(255, 204, 0)'));
  check(`header and footer have accessible brand ${width}`,await page.locator('.wordmark img,.footer-brand img').evaluateAll(imgs=>imgs.length===2&&imgs.every(i=>i.alt.includes('Rodrigo Zani')&&i.getAttribute('width')&&i.getAttribute('height'))));
  layouts.push({width,overflow,axeViolations:axe.violations.length,logo});
  if(width===390){await page.locator('.mobile-menu summary').focus();await page.keyboard.press('Enter');check('keyboard opens native menu',await page.locator('.mobile-menu nav').isVisible());await page.keyboard.press('Escape');check('Escape closes and restores menu focus',!await page.locator('.mobile-menu').getAttribute('open')&&await page.locator('.mobile-menu summary').evaluate(e=>e===document.activeElement));}
  if(width===390||width===1440){await page.goto(local.url);await page.evaluate(()=>document.fonts.ready);await page.evaluate(async()=>{for(const i of document.querySelectorAll('img')){i.loading='eager';await i.decode();}});await page.screenshot({path:`${out}/viewport-${width}.png`});await page.screenshot({path:`${out}/full-${width}.png`,fullPage:true});await page.locator('.site-header').screenshot({path:`${out}/header-${width}.png`});await page.locator('.footer').screenshot({path:`${out}/footer-${width}.png`});}
 }
 await page.locator('[data-model="master-minibus"]').click();check('dynamic technical reference preserved',await page.locator('#model-technical details').getAttribute('data-technical-model')==='master-minibus');await page.getByRole('button',{name:'Elétrico',exact:true}).click();check('Garage filter and photo remain synchronized',await page.locator('#model-name').innerText()==='Kangoo E-Tech'&&await page.locator('#model-media [data-media-slot]').getAttribute('data-media-slot')==='kangoo-e-tech.exterior');
 await page.locator('#direct-contact').click();const auto=await page.locator('#contact-message').inputValue();check('automotive contact gate unchanged',await page.locator('#dialog-whatsapp').getAttribute('href')===null);await page.keyboard.press('Escape');await page.locator('#ot-contact').click();check('OT funnel independent and blocked',auto!==await page.locator('#contact-message').inputValue()&&await page.locator('#dialog-whatsapp').getAttribute('href')===null);await page.keyboard.press('Escape');
 check('profile and approval gates preserved',!profile.confirmed&&!channels.automotive.activationApproved&&!channels.ot.activationApproved&&!ot.approved);
 await page.goto(local.url+'social-metadata-fixture.html');
 const expected={'og:title':manifest.social.title,'og:description':manifest.social.description,'og:type':'website','og:url':testPublication.publicUrl,'og:image':testPublication.publicUrl+'assets/images/social/rodrigo-zani-og-cover.jpg','og:image:width':'1200','og:image:height':'630','og:image:alt':manifest.social.imageAlt,'og:locale':'pt_BR','twitter:card':'summary_large_image','twitter:title':manifest.social.title,'twitter:description':manifest.social.description,'twitter:image':testPublication.publicUrl+'assets/images/social/rodrigo-zani-og-cover.jpg'};
 for(const[key,value]of Object.entries(expected))check(`static metadata ${key}`,await page.locator(`meta[${key.startsWith('og:')?'property':'name'}="${key}"]`).getAttribute('content')===value);
 check('fixture explicitly labeled and without script dependency',(await page.locator('body').innerText()).includes('não é o endereço definitivo')&&await page.locator('script').count()===0);
 for(const width of[1440,390]){await page.setViewportSize({width,height:width===1440?1000:844});await page.goto(local.url+'social-preview.html');await page.evaluate(()=>document.fonts.ready);await page.locator('.card img').first().evaluate(i=>i.decode());check(`three concept cards with no send controls ${width}`,await page.locator('.card').count()===3&&await page.locator('a,button,form').count()===0);check(`social preview no overflow ${width}`,await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));await page.screenshot({path:`${out}/social-concept-${width}.png`,fullPage:true});}
 const nojs=await b.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});await nojs.route('**/*',r=>new URL(r.request().url()).origin===new URL(local.url).origin?r.continue():r.abort());const staticPage=await nojs.newPage();await staticPage.goto(local.url);check('brand and menu rendered statically without JS',await staticPage.locator('.wordmark img').isVisible()&&await staticPage.locator('.mobile-menu summary').isVisible());await staticPage.goto(local.url+'social-metadata-fixture.html');check('metadata exists with JS disabled',await staticPage.locator('meta[property="og:image"]').getAttribute('content')===expected['og:image']);await nojs.close();
 check('normal browsing has no HTTP failures',httpErrors.length===0);
 intentionalFailure=true;await page.route('**/branding/review/rodrigo-zani-logo-*.webp',r=>r.fulfill({status:404,body:'Controlled fallback test'}));await page.goto(local.url);await page.locator('.wordmark .brand-fallback').waitFor();check('missing logo has readable text fallback',(await page.locator('.wordmark').textContent()).trim()==='Rodrigo Zani');
 check('no JavaScript errors',errors.length===0);check('no external requests, messages or native apps',external.length===0);
 const result={version:'0.2.3',base:'6053f2129795672c953a179b4a9f7c27a6de99e1',measuredAt:new Date().toISOString(),passed:checks.length,checks,layouts,errors,httpErrors,external,metadata:expected,browser:await b.version(),limitations:'Chromium Linux local; Edge extension returned ERR_CONNECTION_REFUSED. Conceptual cards are illustrative, not actual platform previews. Reserved example.invalid used only in private metadata fixture. No production or physical device validation. Controlled logo 404 only after normal-flow HTTP check.'};
 await writeFile('docs/v023/acceptance.json',JSON.stringify(result,null,2));console.log(JSON.stringify({passed:checks.length,errors,httpErrors,external,layouts},null,2));
}finally{await b.close();pub.server.close();local.server.close();}
