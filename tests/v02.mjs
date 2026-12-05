import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {startServer} from '../scripts/serve.mjs';
import {launchOptions} from './browser.mjs';
import {steps,profile,ot,publication,channels} from '../assets/js/config.js';
import {missions} from '../assets/js/data/missions.js';
import {mediaSlots,approvedAsset} from '../assets/js/data/media.js';
import {mediaMarkup} from '../assets/js/media.js';
import {authorizedChannel} from '../assets/js/data/contacts.js';
import {fleetSummary} from '../assets/js/fleet.js';
import {approvedUrl,approvedShareUrl,vcard,whatsappUrl} from '../assets/js/share.js';
const evidence=process.env.EVIDENCE_DIR||`.local-review/v${publication.version.replaceAll('.','')}/regression`;
await (await import('node:fs/promises')).mkdir(evidence,{recursive:true});
const results=[],errors=[],blocked=[],requests=[];const check=(name,condition)=>{assert.ok(condition,name);results.push(name);};
const {server,url}=await startServer();const browser=await chromium.launch(await launchOptions());
try{
 const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
 // Prevent every external request, external navigation and native share invocation before any interaction.
 await context.route('**/*',route=>{const target=new URL(route.request().url());if(target.origin!==new URL(url).origin){blocked.push(target.href);return route.abort();}requests.push(target.href);return route.continue();});
 await context.addInitScript(()=>{window.__share=[];window.__copies=[];Object.defineProperty(navigator,'share',{configurable:true,value:async(data)=>{window.__share.push(data);}});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>window.__copies.push(text)}});});
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
 await page.goto(url);await page.locator('#fleet-step input').first().waitFor();await page.evaluate(()=>document.fonts.ready);
 check('noindex,nofollow',await page.locator('meta[name=robots]').getAttribute('content')==='noindex, nofollow');
 check('single H1',await page.locator('h1').count()===1);
 check('seven products configured',await page.locator('[data-model]').count()===7);
 check('contact approval gates closed',!profile.confirmed&&!channels.automotive.disclosureApproved&&!channels.automotive.activationApproved&&!ot.approved&&!publication.publicUrl);
 await page.keyboard.press('Tab');check('skip link keyboard focus',await page.locator('.skip-link').evaluate(el=>el===document.activeElement));await page.keyboard.press('Enter');
 await page.locator('#fleet-next').click();check('empty step prevented',await page.locator('#fleet-error').innerText()==='Escolha uma opção para continuar.');
 const answer={};for(let i=0;i<4;i++){answer[steps[i].key]=steps[i].options[0];await page.getByRole('radio',{name:steps[i].options[0],exact:true}).check();await page.locator('#fleet-next').click();}
 check('four-stage summary matches choices',await page.locator('#fleet-summary').inputValue()===fleetSummary(answer));
 check('result receives focus',await page.locator('#result-title').evaluate(el=>el===document.activeElement));
 await page.locator('#copy-summary').click();check('copy is user initiated',await page.evaluate(()=>window.__copies[0])===fleetSummary(answer));
 await page.locator('#fleet-contact').click();check('fleet context reaches review dialog',await page.locator('#contact-message').inputValue()===fleetSummary(answer));
 check('no outgoing WhatsApp anchor',await page.locator('#dialog-whatsapp').getAttribute('href')===null);await page.keyboard.press('Escape');
 check('dialog focus restored',await page.locator('#fleet-contact').evaluate(el=>el===document.activeElement));
 await page.locator('#fleet-edit').click();check('answers retained for review',await page.getByRole('radio',{name:steps[0].options[0],exact:true}).isChecked());
 await page.locator('#fleet-next').click();await page.getByRole('radio',{name:steps[1].options[1],exact:true}).check();await page.locator('#fleet-back').click();await page.locator('#fleet-next').click();check('back preserves edited answer',await page.getByRole('radio',{name:steps[1].options[1],exact:true}).isChecked());
 for(let i=1;i<4;i++)await page.locator('#fleet-next').click();await page.locator('#fleet-reset').click();check('reset clears choices',await page.locator('#fleet-step input:checked').count()===0);
 await page.locator('#solucoes [data-mission="eletrica"]').click();await page.getByRole('radio',{name:steps[0].options[1],exact:true}).check();await page.locator('#fleet-next').click();check('solution prefills matching need',await page.getByRole('radio',{name:'Avaliar mobilidade elétrica',exact:true}).isChecked());
 for(const [filter,count]of [['Carga',5],['Passageiros',1],['Elétrico',1],['Todos',7]]){await page.getByRole('button',{name:filter,exact:true}).click();check(`filter ${filter} count`,await page.locator('[data-model]:visible').count()===count);}
 await page.locator('[data-model="master-minibus"]').click();check('Executiva marked as unconfirmed',await page.locator('#model-note').isVisible()&&(await page.locator('#model-note').innerText()).includes('não confirmada'));
 await page.locator('#model-contact').click();check('model context preserved',(await page.locator('#contact-message').inputValue()).includes('Master Minibus'));await page.keyboard.press('Escape');
 await page.locator('#direct-contact').click();check('direct automotive dialog',await page.locator('#dialog-title').innerText()==='Conversa com Rodrigo Zani');await page.keyboard.press('Tab');check('modal traps focus',await page.evaluate(()=>document.querySelector('#contact-dialog').contains(document.activeElement)));await page.keyboard.press('Escape');
 await page.locator('#ot-contact').click();check('OT funnel independent',(await page.locator('#contact-message').inputValue())===ot.message&&!((await page.locator('#contact-message').inputValue()).includes('Master')));check('OT approval gate closed',await page.locator('#dialog-whatsapp').getAttribute('href')===null);await page.keyboard.press('Escape');
 const downloadEvent=page.waitForEvent('download');await page.locator('#save-contact').click();const download=await downloadEvent;check('vCard downloaded',download.suggestedFilename()==='rodrigo-zani-demonstracao.vcf');const card=await readFile(await download.path(),'utf8');check('vCard has no pending phone and only approved preview URL',card.includes('BEGIN:VCARD')&&!card.includes('TEL;')&&(approvedShareUrl()?card.includes('URL:'+approvedShareUrl()):!card.includes('URL:')));
 await page.locator('#share-profile').click();check('native share blocked without approved publication URL',await page.evaluate(()=>window.__share.length===0));
 await page.evaluate(()=>Object.defineProperty(navigator,'share',{configurable:true,value:undefined}));await page.locator('#share-profile').click();check('share clipboard fallback',await page.evaluate(()=>window.__copies.at(-1).includes('Rodrigo Zani')));
 await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error('permission denied')}}}));await page.locator('#share-profile').click();check('manual copy after permission failure',await page.locator('#share-fallback').isVisible());
 await page.locator('#privacy-button').click();check('privacy dialog visible',await page.locator('#privacy-dialog').isVisible());await page.keyboard.press('Escape');
 check('no local/session storage',await page.evaluate(()=>localStorage.length===0&&sessionStorage.length===0));
 check('no analytics or external resources',requests.every(r=>new URL(r).origin===new URL(url).origin));
 check('CSP no connections or forms',(await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content')).includes("connect-src 'none'"));
 check('reject unsafe URLs',!approvedUrl('javascript:alert(1)')&&!approvedUrl('https://u:p@example.com')&&!approvedUrl(null));check('safe WhatsApp encoder',whatsappUrl('bad','hello')===null&&decodeURIComponent(whatsappUrl('5500000000000','a & b')).endsWith('a & b'));
 check('reject incomplete and arbitrary qualification',fleetSummary({})===null&&fleetSummary({...answer,segment:'<script>'})===null);
 // New V0.2 workflow coverage, preserving the existing Fleet/Garage/Share regression checks above.
 for(const mission of missions){
  await page.locator(`#solucoes [data-mission="${mission.id}"]`).click();
  check(`mission ${mission.id} context`,(await page.locator('#fleet-context-text').innerText()).includes(mission.name));
  if(mission.segment)check(`mission ${mission.id} segment prefill`,await page.getByRole('radio',{name:mission.segment,exact:true}).isChecked());
  else await page.getByRole('radio',{name:steps[0].options[0],exact:true}).check();
  await page.locator('#fleet-next').click();check(`mission ${mission.id} need prefill`,await page.getByRole('radio',{name:mission.need,exact:true}).isChecked());
 }
 await page.locator('#aplicacoes [data-mission="refrigerado"]').click();
 check('conversion context explicitly marked',(await page.locator('#fleet-context-text').innerText()).includes('Aplicação em análise: Transporte refrigerado'));
 for(let i=0;i<4;i++){if(!(await page.locator('#fleet-step input:checked').count()))await page.locator('#fleet-step input').first().check();await page.locator('#fleet-next').click();}
 check('conversion source preserved in summary',(await page.locator('#fleet-summary').inputValue()).includes('Aplicação em análise: Transporte refrigerado'));
 await page.locator('#direct-contact').click();check('central conversion inherits full diagnostic',(await page.locator('#contact-message').inputValue()).includes('Transporte refrigerado')&&(await page.locator('#contact-message').inputValue()).includes('Quantidade:'));await page.keyboard.press('Escape');
 await page.locator('#clear-context').click();check('clear context retains explicit answers',!(await page.locator('#fleet-summary').inputValue()).includes('refrigerado')&&(await page.locator('#fleet-summary').inputValue()).includes('Quantidade:'));
 await page.locator('[data-model="master-furgao"]').click();
 for(const item of ['exterior','gallery','interior']){await page.locator(`[data-view="${item}"]`).click();check(`garage ${item} slot`,await page.locator('#model-media [data-media-slot]').getAttribute('data-media-slot')===`master-furgao.${item}`);}
 await page.locator('[data-model="kangoo"]').click();check('changing model resets gallery coherently',await page.locator('#model-media [data-media-slot]').getAttribute('data-media-slot')==='kangoo.exterior');
 await page.locator('#model-diagnostic').click();check('garage model enters fleet',(await page.locator('#fleet-context-text').innerText()).includes('Kangoo'));
 for(let i=0;i<4;i++){if(!(await page.locator('#fleet-step input:checked').count()))await page.locator('#fleet-step input').first().check();await page.locator('#fleet-next').click();}
 check('garage model appears in summary',(await page.locator('#fleet-summary').inputValue()).includes('Modelo de interesse: Kangoo'));
 await page.locator('#fleet-reset').click();check('reset clears context as well as answers',!(await page.locator('#fleet-context').isVisible())&&await page.locator('#fleet-step input:checked').count()===0);
 check('technical disclosure icon correctly sized',await page.locator('.technical summary svg').evaluate(el=>el.getBoundingClientRect().width<=24&&el.getBoundingClientRect().height<=24));
 await page.locator('.technical summary').click();check('technical disclosure has no invented specs',(await page.locator('.technical').innerText()).includes('Aguardando validação'));await page.locator('.technical summary').click();
 check('32 independently configurable photographic slots',Object.keys(mediaSlots).length===32);
 check('no invented or unapproved photograph rendered',await page.locator('.media-frame img').count()===0);
 const fakeAsset={approved:true,alt:'Imagem de teste',width:1800,height:1125,desktop:[{src:'./assets/images/test-1800.webp',width:1800}],mobile:[{src:'./assets/images/test-900.webp',width:900}]};
 check('approved media contract generates responsive picture',approvedAsset(fakeAsset)&&mediaMarkup('hero',{assetOverride:fakeAsset,priority:true}).includes('<picture>')&&mediaMarkup('hero',{assetOverride:fakeAsset}).includes('srcset=')&&mediaMarkup('hero',{assetOverride:fakeAsset}).includes('width="1800" height="1125"'));
 check('unapproved asset always stays placeholder',!mediaMarkup('hero',{assetOverride:{...fakeAsset,approved:false}}).includes('<img'));
 check('external and traversal media rejected',!approvedAsset({...fakeAsset,desktop:[{src:'https://example.com/photo.webp',width:900}]})&&!approvedAsset({...fakeAsset,mobile:[{src:'./assets/images/../private.webp',width:900}]}));
 check('number confirmation does not authorize contact',channels.automotive.numberConfirmed&&!authorizedChannel('automotive',true)&&!authorizedChannel('ot',true));
 const fs=await import('node:fs/promises');const assets=[];async function list(dir){for(const entry of await fs.readdir(dir,{withFileTypes:true})){const path=`${dir}/${entry.name}`;if(entry.isDirectory())await list(path);else if(!path.endsWith('.woff2'))assets.push({path,text:await fs.readFile(path,'utf8')});}}await list('site');
 check('generated assets contain no phone numbers',assets.every(({text})=>!/(?:55[ .()+-]*)?(?:19|11)[ .()+-]*9[ .()+-]*(?:9297|1245)[ .()+-]*(?:7109|9144)/.test(text)));
 check('no external contact href in generated HTML',!(await fs.readFile('site/index.html','utf8')).match(/href=["'](?:tel:|mailto:|https:\/\/wa.me)/));
 await page.setViewportSize({width:390,height:844});await page.locator('.mobile-menu summary').click();check('mobile menu functional',await page.locator('.mobile-menu nav').isVisible());await page.locator('.mobile-menu a[href="#solucoes"]').click();check('mobile menu closes after choice',!(await page.locator('.mobile-menu').getAttribute('open')));await page.locator('.mobile-menu summary').click();await page.keyboard.press('Escape');check('mobile menu Escape closes',!(await page.locator('.mobile-menu').getAttribute('open')));
 const layouts=[];for(const width of [320,360,390,768,1024,1440]){await page.setViewportSize({width,height:1000});await page.goto(url);await page.locator('#fleet-step input').first().waitFor();await page.evaluate(()=>document.fonts.ready);const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);check(`no horizontal overflow ${width}`,!overflow);const axe=await new AxeBuilder({page}).analyze();check(`axe zero violations ${width}`,axe.violations.length===0 || (console.log(JSON.stringify(axe.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})))),false));layouts.push({width,violations:axe.violations,passes:axe.passes.length});if(width===390||width===1440){await page.screenshot({path:`${evidence}/${width===390?'mobile':'desktop'}-${width}.png`,fullPage:true});await page.screenshot({path:`${evidence}/${width===390?'mobile':'desktop'}-hero-${width}.png`});}}
 await page.setViewportSize({width:390,height:844});await page.goto(url);for(let i=0;i<4;i++){await page.getByRole('radio',{name:steps[i].options[0],exact:true}).check();await page.locator('#fleet-next').click();}await page.locator('#fleet-result').screenshot({path:`${evidence}/mobile-fleet-result.png`});
 await page.locator('#fleet-contact').click();const modalAxe=await new AxeBuilder({page}).analyze();check('result dialog accessible mobile',modalAxe.violations.length===0);await page.keyboard.press('Escape');
 await page.reload();check('reload clears fleet state',await page.locator('#fleet-step input:checked').count()===0);await page.getByRole('button',{name:'Elétrico',exact:true}).click();check('mobile filter functional',await page.locator('#model-name').innerText()==='Kangoo E-Tech');
 await page.emulateMedia({reducedMotion:'reduce'});check('reduced motion respected',await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior==='auto'));
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});await nojs.route('**/*',route=>new URL(route.request().url()).origin===new URL(url).origin?route.continue():route.abort());const fallback=await nojs.newPage();await fallback.goto(url);check('static identity without JS',await fallback.locator('h1').isVisible());check('static catalog without JS',(await fallback.locator('#garage noscript').innerText()).includes('Kangoo E-Tech'));await nojs.close();
 check('no JS/console errors',errors.length===0);check('no external request attempts',blocked.length===0);
 await writeFile(`${evidence}/acceptance.json`,JSON.stringify({measuredAt:new Date().toISOString(),browser:await browser.version(),base:url,passed:results.length,checks:results,errors,blocked,layouts,limitations:'Chromium Linux. No physical device. Native share mocked; external requests blocked. Browser extension could not reach development localhost (connection refused).'},null,2));console.log(JSON.stringify({passed:results.length,errors,blocked,layouts},null,2));
}finally{await browser.close();server.close();}
