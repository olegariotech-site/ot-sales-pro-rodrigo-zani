import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {startServer} from '../scripts/serve.mjs';
import {launchOptions} from './browser.mjs';
import {catalog} from '../assets/js/catalog.js';
import {publication} from '../assets/js/config.js';
const release=publication.version.replaceAll('.','');
const out=process.env.PHOTO_EVIDENCE_DIR||`.local-review/v${release}/evidence`;await mkdir(out,{recursive:true});
const checks=[],errors=[],external=[];const check=(name,ok)=>{assert.ok(ok,name);checks.push(name);};
const inventory=JSON.parse(await readFile('config/photography.json','utf8')).assets;
check('30 original photographs inventoried',inventory.length===30);
for(const a of inventory)check(`original unchanged ${a.path}`,createHash('sha256').update(await readFile(a.path)).digest('hex')===a.sha256);
check('no commercial permission presumed',inventory.every(a=>!a.publicationApproved&&!a.authorizationEvidence));
const allFiles=async(dir)=>{const result=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=`${dir}/${e.name}`;if(e.isDirectory())result.push(...await allFiles(p));else result.push(p);}return result;};
const publicFiles=await allFiles('site');
check('public payload has no original or derived photograph',publicFiles.every(p=>!p.startsWith('site/assets/images/')&&!/\.(?:webp|avif|png|jpe?g)$/i.test(p)));
check('public payload has no review manifest or evidence',!publicFiles.some(p=>/photography|variants|evidence|local-review/.test(p)));
const publicText=(await Promise.all(publicFiles.filter(p=>!p.endsWith('.woff2')).map(p=>readFile(p,'utf8')))).join('\n');
check('no pending photo reference embedded in public payload',inventory.every(a=>!publicText.includes(a.path)&&!publicText.includes(a.path.split('/').at(-1))));
check('no local review enablement serialized in public payload',!publicText.includes('mediaPolicy.localReview=true;')&&!publicText.includes('"reviewOnly":true'));
const pub=await startServer();const local=await startServer(0,{reviewLocal:true});const browser=await chromium.launch(await launchOptions());
try {
 check('both servers bind exclusively to loopback',pub.server.address().address==='127.0.0.1'&&local.server.address().address==='127.0.0.1');
 const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
 await context.route('**/*',r=>{const origin=new URL(r.request().url()).origin;if(![new URL(pub.url).origin,new URL(local.url).origin].includes(origin)){external.push(r.request().url());return r.abort();}return r.continue();});
 await context.addInitScript(()=>{Object.defineProperty(navigator,'share',{value:async()=>{},configurable:true});Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{}},configurable:true});});
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
 await page.goto(pub.url+'?review=true&localReview=true');
 check('URL parameters cannot activate photographs',await page.locator('.media-frame img').count()===0&&await page.locator('body').getAttribute('data-build')==='public');
 for(const a of inventory){const response=await page.request.get(pub.url+a.path);check(`public direct file blocked ${a.path}`,response.status()===404);}
 await page.goto(local.url);await page.evaluate(()=>document.fonts.ready);
 check('local review visibly identified',(await page.locator('.edition-bar').innerText()).includes('Homologação local'));
 check('noindex preserved',await page.locator('meta[name=robots]').getAttribute('content')==='noindex, nofollow');
 const hero=page.locator('[data-media-slot="hero"] img');await hero.waitFor();await hero.evaluate(img=>img.decode());
 check('hero eager and high priority',await hero.getAttribute('loading')==='eager'&&await hero.getAttribute('fetchpriority')==='high');
 check('all image dimensions and responsive candidates explicit',await page.locator('.media-frame img').evaluateAll(imgs=>imgs.every(i=>i.width>0&&i.height>0&&i.srcset&&i.getAttribute('width')&&i.getAttribute('height'))));
 check('below-fold photographs lazy',await page.locator('#entregas img,#solucoes img,#aplicacoes img').evaluateAll(imgs=>imgs.length===6&&imgs.every(i=>i.loading==='lazy')));
 check('four real delivery frames without invented identities',await page.locator('#entregas article').count()===4&&!(await page.locator('#entregas').innerText()).includes('cliente satisfeito'));
 // Every family and view is compared against the curated manifest, including blocked assignments.
 const browserAssignments=await page.evaluate(async()=>Object.fromEntries(Object.entries((await import('./assets/js/data/media.js')).mediaSlots).map(([key,slot])=>[key,slot.asset])));
 for(const model of catalog){
  await page.locator(`[data-model="${model.id}"]`).click();
  check(`${model.id} resets to exterior`,await page.locator('[data-view="exterior"]').getAttribute('aria-pressed')==='true');
  for(const view of ['exterior','gallery','interior']){
   await page.locator(`[data-view="${view}"]`).click();const key=`${model.id}.${view}`,asset=browserAssignments[key];
   check(`${key} consistent family and view`,await page.locator('#model-name').innerText()===model.name&&await page.locator('#model-media [data-media-slot]').getAttribute('data-media-slot')===key);
   if(asset){const img=page.locator('#model-media img');await img.evaluate(i=>i.decode());check(`${key} decodes exact curated image`,(await img.getAttribute('src')).includes(asset.desktop.at(-1).src.slice(2))&&(await page.locator('#media-caption').innerText()).includes('direitos pendentes'));}
   else check(`${key} remains safely reserved`,await page.locator('#model-media img').count()===0&&await page.locator('#model-media .media-placeholder').isVisible());
  }
 }
 check('Furgão exterior remapped to actual vehicle',browserAssignments['master-furgao.exterior'].desktop[0].src.includes('renault-master-hero'));
 check('Furgão mislabeled exterior used as cabin gallery',browserAssignments['master-furgao.gallery'].desktop[0].src.includes('master-furgao-exterior'));
 check('wrong Minibus and Vitré interiors blocked',!browserAssignments['master-minibus.interior']&&!browserAssignments['master-vitre.interior']);
 check('all three unproven Pro assignments blocked',['exterior','gallery','interior'].every(v=>!browserAssignments[`master-pro.${v}`]));
 for(const filter of ['Carga','Passageiros','Elétrico','Todos']){await page.getByRole('button',{name:filter,exact:true}).click();check(`filter ${filter} preserves valid selected image`,await page.locator('[data-model][aria-pressed="true"]:visible').count()===1);}
 // Keyboard selection remains on native buttons; the horizontal gallery is keyboard scrollable.
 await page.locator('[data-model="kangoo"]').focus();await page.keyboard.press('Enter');check('keyboard model selection',await page.locator('#model-name').innerText()==='Kangoo');
 await page.locator('[data-view="interior"]').focus();await page.keyboard.press('Space');check('keyboard view selection',await page.locator('[data-view="interior"]').getAttribute('aria-pressed')==='true');
 await page.locator('#model-diagnostic').click();check('photo selection feeds Fleet context',(await page.locator('#fleet-context-text').innerText()).includes('Kangoo'));
 for(let i=0;i<4;i++){await page.locator('#fleet-step input').first().check();await page.locator('#fleet-next').click();}
 check('Fleet summary preserved with model',(await page.locator('#fleet-summary').inputValue()).includes('Kangoo'));
 await page.locator('#fleet-contact').click();const automotive=await page.locator('#contact-message').inputValue();check('automotive channel stays blocked',await page.locator('#dialog-whatsapp').getAttribute('href')===null);await page.keyboard.press('Escape');
 await page.locator('#ot-contact').click();check('OT funnel independent and blocked',await page.locator('#contact-message').inputValue()!==automotive&&await page.locator('#dialog-whatsapp').getAttribute('href')===null);await page.keyboard.press('Escape');
 const layouts=[];
 for(const width of [320,390,768,1024,1440]){
  await page.setViewportSize({width,height:width===390?844:1000});await page.goto(local.url);await page.evaluate(()=>document.fonts.ready);
  // Load lazy images for a true photographed capture rather than empty deferred frames.
  await page.evaluate(async()=>{for(const img of document.querySelectorAll('img')){img.loading='eager';try{await img.decode();}catch{}}});
  check(`no page overflow ${width}`,await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
  const axe=await new AxeBuilder({page}).analyze();check(`axe zero violations ${width}`,axe.violations.length===0||(console.log(JSON.stringify(axe.violations)),false));layouts.push({width,violations:axe.violations.length,passes:axe.passes.length});
  const portrait=await page.locator('[data-media-slot="portrait"] img').evaluate(i=>i.currentSrc);
  check(`portrait source appropriate at ${width}`,width<=760?portrait.includes('portrait-mobile-'):!portrait.includes('portrait-mobile-'));
  if(width===390||width===1440){await page.screenshot({path:`${out}/v021-${width}-full.png`,fullPage:true});await page.screenshot({path:`${out}/v021-${width}-hero.png`});await page.locator('#entregas').screenshot({path:`${out}/deliveries-${width}.png`});await page.locator('#garage').screenshot({path:`${out}/garage-${width}.png`});}
  if(width===390){await page.locator('.delivery-gallery').focus();await page.keyboard.press('ArrowRight');await page.waitForFunction(()=>document.querySelector('.delivery-gallery').scrollLeft>0);check('delivery carousel keyboard scroll',await page.locator('.delivery-gallery').evaluate(el=>el.scrollLeft>0));}
 }
 await page.setViewportSize({width:390,height:844});await page.goto(local.url);
 await page.locator('.mobile-menu summary').click();await page.locator('.mobile-menu a[href="#garage"]').click();check('mobile navigation functional',!await page.locator('.mobile-menu').getAttribute('open'));
 await page.locator('[data-model="kangoo"]').click();await page.locator('[data-view="gallery"]').click();
 // Controlled 404: only this photographed view fails. No external URL, app, phone or message is opened.
 await page.route('**/assets/images/review/kangoo-interior-*.webp',r=>r.fulfill({status:404,body:'Intentional missing image'}));
 const before=await page.locator('#model-media .media-frame').boundingBox();await page.locator('[data-view="interior"]').click();await page.locator('#model-media .media-placeholder').waitFor();
 const after=await page.locator('#model-media .media-frame').boundingBox();check('missing image recovers with reserved height',Math.abs(before.height-after.height)<1&&(await page.locator('#media-caption').innerText()).includes('indisponível'));
 await page.locator('[data-view="exterior"]').click();await page.locator('#model-media img').evaluate(i=>i.decode());check('valid view recovers after image failure',await page.locator('#model-media img').count()===1);
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});await nojs.route('**/*',r=>new URL(r.request().url()).origin===new URL(local.url).origin?r.continue():r.abort());const staticPage=await nojs.newPage();await staticPage.goto(local.url);check('static photographs and identity without JS',await staticPage.locator('h1').isVisible()&&await staticPage.locator('[data-media-slot="hero"] img').isVisible());await nojs.close();
 check('no unexpected JavaScript errors',errors.length===0);check('no external requests or apps',external.length===0);
 const result={version:publication.version,mode:'local-review',passed:checks.length,checks,layouts,errors,external,measuredAt:new Date().toISOString(),browser:await browser.version(),limitations:'Automated Chromium Linux. No physical devices. Local browser extension could not reach container loopback. Native share mocked; external requests blocked. One intentional image 404 exercises recovery.'};
 await writeFile(`${out}/acceptance.json`,JSON.stringify(result,null,2));await mkdir(`docs/v${release}`,{recursive:true});await writeFile(`docs/v${release}/photography-acceptance.json`,JSON.stringify(result,null,2));console.log(JSON.stringify({passed:checks.length,layouts,errors,external}));
}finally{await browser.close();pub.server.close();local.server.close();}
