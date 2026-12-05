import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {startServer} from '../scripts/serve.mjs';
import {launchOptions} from './browser.mjs';
import {catalog} from '../assets/js/catalog.js';
import {technicalMarkup} from '../assets/js/technical.js';
const out='../v022-evidence/after';await mkdir(out,{recursive:true});
const checks=[],errors=[],consoleErrors=[],external=[],technicalSequence=[],layouts=[];
const check=(name,ok)=>{assert.ok(ok,name);checks.push(name);};
const {server,url}=await startServer(0,{reviewLocal:true});const browser=await chromium.launch(await launchOptions());
try{
 const ctx=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
 await ctx.route('**/*',r=>{if(new URL(r.request().url()).origin!==new URL(url).origin){external.push(r.request().url());return r.abort();}return r.continue();});
 await ctx.addInitScript(()=>{Object.defineProperty(navigator,'share',{configurable:true,value:async()=>{}});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{}}});});
 const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')consoleErrors.push(m.text());});
 await page.goto(url);await page.locator('#fleet-step input').first().waitFor();
 check('page identity',page.url()===url&&(await page.title()).includes('Rodrigo Zani'));
 check('meaningful nonblank page',await page.locator('h1').isVisible()&&await page.locator('[data-model]').count()===7);
 check('approved hero copy preserved',(await page.locator('h1').innerText()).replace(/\s+/g,' ').trim()==='Seu negócio precisa ir mais longe.'&&await page.locator('.hero-subtitle').innerText()==='Eu ajudo você a chegar lá.');
 check('technical source progressive by default',!(await page.locator('#model-technical details').getAttribute('open'))&&!(await page.locator('#model-source').isVisible()));
 await page.locator('#model-technical summary').click();
 for(const m of catalog){
  await page.locator(`[data-model="${m.id}"]`).click();
  const observed={selected:await page.locator('#model-name').innerText(),technicalId:await page.locator('#model-technical details').getAttribute('data-technical-model'),technicalName:await page.locator('[data-technical-name]').innerText(),source:await page.locator('#model-source').getAttribute('href'),expanded:await page.locator('#model-technical details').getAttribute('open')!==null,dimensions:await page.locator('#model-technical dd').allTextContents()};
  technicalSequence.push(observed);
  check(`${m.id} technical panel follows selected model`,observed.selected===m.name&&observed.technicalId===m.id&&observed.technicalName===m.name&&observed.source===m.source);
  check(`${m.id} progressive state and unapproved specs preserved`,observed.expanded&&observed.dimensions[0]==='Aguardando validação brasileira.'&&observed.dimensions[1]==='Aguardando validação por versão.');
 }
 await page.getByRole('button',{name:'Passageiros',exact:true}).click();check('filter also refreshes technical component',await page.locator('#model-technical details').getAttribute('data-technical-model')==='master-minibus');
 await page.getByRole('button',{name:'Elétrico',exact:true}).click();check('electric filter uses matching technical source',await page.locator('[data-technical-name]').innerText()==='Kangoo E-Tech'&&(await page.locator('#model-source').getAttribute('href')).includes('kangoo-e-tech'));
 await page.setViewportSize({width:390,height:844});const expandedAxe=await new AxeBuilder({page}).analyze();check('expanded technical panel accessible',expandedAxe.violations.length===0);
 await page.locator('#model-technical').screenshot({path:`${out}/technical-kangoo-e-tech-390.png`});
 // Deliberately different, synthetic unit fixtures: never inserted into the site or catalog.
 const fixture={id:'test-only',name:'FIXTURE <A>',source:'https://www.renault.com.br/',technical:{approved:false,dimensions:'UNAPPROVED DIMENSION',capacity:'UNAPPROVED CAPACITY'}};
 check('pending technical values cannot leak',!technicalMarkup(fixture).includes('UNAPPROVED'));
 check('shared renderer escapes content',technicalMarkup(fixture).includes('FIXTURE &lt;A&gt;'));
 check('approved unit fixture renders through same contract',technicalMarkup({...fixture,technical:{approved:true,dimensions:'UNIT TEST DIMENSION',capacity:'UNIT TEST CAPACITY'}}).includes('UNIT TEST DIMENSION'));
 const inventory=JSON.parse(await readFile('config/photography.json','utf8'));
 check('delivery 02 publication block explicit',inventory.assets.find(a=>a.path.includes('/deliveries/02-')).publicationBlocks.includes('third-party-plate-pending-approved-treatment'));
 for(const width of [320,390,768,1024,1440]){
  await page.setViewportSize({width,height:width===1440?1000:844});await page.goto(url);await page.evaluate(()=>document.fonts.ready);
  const result=await page.evaluate(()=>{const style=e=>getComputedStyle(e);const r=e=>e.getBoundingClientRect();const portrait=document.querySelector('.hero-portrait'),art=document.querySelector('.hero-art'),h1=document.querySelector('h1');return{scroll:document.documentElement.scrollWidth,width:innerWidth,h1:parseFloat(style(h1).fontSize),body:parseFloat(style(document.body).fontSize),portraitTop:r(portrait).top,portraitOverlap:!(r(portrait).right<=r(art).left||r(portrait).left>=r(art).right||r(portrait).bottom<=r(art).top||r(portrait).top>=r(art).bottom),garageBackground:style(document.querySelector('#garage')).backgroundColor,garagePhotoWidth:r(document.querySelector('#model-media')).width,headings:[...document.querySelectorAll('#trajetoria h2,#garage h2,#entregas h2,#solucoes h2')].map(e=>parseFloat(style(e).fontSize)),shadow:[...document.querySelectorAll('*')].some(e=>style(e).boxShadow!=='none'),gradient:[...document.querySelectorAll('*')].some(e=>style(e).backgroundImage.includes('gradient')),font:style(document.body).fontFamily};});
  layouts.push({width,...result});
  check(`no page overflow ${width}`,result.scroll===width);
  check(`hero typography scale ${width}`,width<=760?result.h1>=32&&result.h1<=42:result.h1>=56&&result.h1<=80);
  check(`section and body typography scale ${width}`,result.body>=16&&result.body<=18&&result.headings.every(s=>s>=28&&s<=48));
  check(`portrait integrated without photo overlap ${width}`,!result.portraitOverlap&&result.portraitTop<350);
  check(`clear Garage surface ${width}`,result.garageBackground==='rgb(245, 245, 245)');
  check(`no decorative shadow or gradient ${width}`,!result.shadow&&!result.gradient);
  check(`Manrope retained ${width}`,result.font.startsWith('Manrope'));
  if(width>=1024)check(`photograph dominates Garage width ${width}`,result.garagePhotoWidth/width>.5);
  await page.evaluate(async()=>{for(const img of document.querySelectorAll('img')){img.loading='eager';try{await img.decode();}catch{}}});
  check(`delivery original proportions ${width}`,await page.locator('#entregas figure').evaluateAll(figs=>figs.every(f=>{const img=f.querySelector('img'),r=f.querySelector('.media-frame').getBoundingClientRect();return Math.abs(r.width/r.height-img.naturalWidth/img.naturalHeight)<.01&&getComputedStyle(img).objectFit==='contain';})));
  if(width===390){await page.locator('[data-model="kangoo-e-tech"]').focus();check('model rail reveals keyboard-focused model',await page.locator('.model-list').evaluate(e=>e.scrollLeft>0));await page.keyboard.press('Enter');check('keyboard selection updates technical panel',await page.locator('#model-technical details').getAttribute('data-technical-model')==='kangoo-e-tech');}
  if(width===390||width===1440){await page.goto(url);await page.evaluate(()=>document.fonts.ready);await page.evaluate(async()=>{for(const i of document.querySelectorAll('img')){i.loading='eager';await i.decode();}});await page.screenshot({path:`${out}/viewport-${width}.png`});await page.screenshot({path:`${out}/full-${width}.png`,fullPage:true});for(const[id,name]of[['inicio','hero'],['trajetoria','identity'],['entregas','deliveries'],['garage','garage']])await page.locator('#'+id).screenshot({path:`${out}/${name}-${width}.png`});}
 }
 await page.setViewportSize({width:390,height:844});await page.goto(url);await page.locator('#direct-contact').click();const modalAxe=await new AxeBuilder({page}).analyze();check('contact dialog accessible after typography refinement',modalAxe.violations.length===0);check('commercial channel still blocked',await page.locator('#dialog-whatsapp').getAttribute('href')===null);await page.keyboard.press('Escape');
 check('no JavaScript or console errors',errors.length===0&&consoleErrors.length===0);check('no external resource or native app attempts',external.length===0);
 const result={version:'0.2.2',base:'643d00fcadb2d8c7562ffead343a879b2ddfabd6',measuredAt:new Date().toISOString(),passed:checks.length,checks,technicalSequence,layouts,errors,consoleErrors,external,browser:await browser.version(),method:'Local controlled Chromium; connected Edge returned ERR_CONNECTION_REFUSED for loopback. No physical device validation. Synthetic unit values are not deployed. Lazy images eagerly decoded only for screenshots.'};
 await writeFile('docs/v022/design-acceptance.json',JSON.stringify(result,null,2));await writeFile(`${out}/design-acceptance.json`,JSON.stringify(result,null,2));console.log(JSON.stringify({passed:checks.length,errors,consoleErrors,external,layouts},null,2));
}finally{await browser.close();server.close();}
