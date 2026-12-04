import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {startServer} from '../scripts/serve.mjs';
import {launchOptions} from './browser.mjs';
import {steps,profile,ot,publication} from '../assets/js/config.js';
import {fleetSummary} from '../assets/js/fleet.js';
import {approvedUrl,vcard,whatsappUrl} from '../assets/js/share.js';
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
 check('contact approval gates closed',!profile.confirmed&&!profile.contact.approved&&!ot.approved&&!publication.publicUrl);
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
 await page.locator('[data-solution="6"]').click();await page.getByRole('radio',{name:steps[0].options[1],exact:true}).check();await page.locator('#fleet-next').click();check('solution prefills matching need',await page.getByRole('radio',{name:'Avaliar mobilidade elétrica',exact:true}).isChecked());
 for(const [filter,count]of [['Carga',5],['Passageiros',1],['Elétrico',1],['Todos',7]]){await page.getByRole('button',{name:filter,exact:true}).click();check(`filter ${filter} count`,await page.locator('[data-model]:visible').count()===count);}
 await page.locator('[data-model="master-minibus"]').click();check('Executiva marked as unconfirmed',await page.locator('#model-note').isVisible()&&(await page.locator('#model-note').innerText()).includes('não confirmada'));
 await page.locator('#model-contact').click();check('model context preserved',(await page.locator('#contact-message').inputValue()).includes('Master Minibus'));await page.keyboard.press('Escape');
 await page.locator('#direct-contact').click();check('direct automotive dialog',await page.locator('#dialog-title').innerText()==='Conversa com Rodrigo Zani');await page.keyboard.press('Tab');check('modal traps focus',await page.evaluate(()=>document.querySelector('#contact-dialog').contains(document.activeElement)));await page.keyboard.press('Escape');
 await page.locator('#ot-contact').click();check('OT funnel independent',(await page.locator('#contact-message').inputValue())===ot.message&&!((await page.locator('#contact-message').inputValue()).includes('Master')));check('OT approval gate closed',await page.locator('#dialog-whatsapp').getAttribute('href')===null);await page.keyboard.press('Escape');
 const downloadEvent=page.waitForEvent('download');await page.locator('#save-contact').click();const download=await downloadEvent;check('vCard downloaded',download.suggestedFilename()==='rodrigo-zani-demonstracao.vcf');const card=await readFile(await download.path(),'utf8');check('vCard has no unconfirmed phone or URL',card.includes('BEGIN:VCARD')&&!card.includes('TEL;')&&!card.includes('URL:'));
 await page.locator('#share-profile').click();check('native share mocked, no app opened',await page.evaluate(()=>window.__share.length===1&&!window.__share[0].url));
 await page.evaluate(()=>Object.defineProperty(navigator,'share',{configurable:true,value:undefined}));await page.locator('#share-profile').click();check('share clipboard fallback',await page.evaluate(()=>window.__copies.at(-1).includes('Rodrigo Zani')));
 await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error('permission denied')}}}));await page.locator('#share-profile').click();check('manual copy after permission failure',await page.locator('#share-fallback').isVisible());
 await page.locator('#privacy-button').click();check('privacy dialog visible',await page.locator('#privacy-dialog').isVisible());await page.keyboard.press('Escape');
 check('no local/session storage',await page.evaluate(()=>localStorage.length===0&&sessionStorage.length===0));
 check('no analytics or external resources',requests.every(r=>new URL(r).origin===new URL(url).origin));
 check('CSP no connections or forms',(await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content')).includes("connect-src 'none'"));
 check('reject unsafe URLs',!approvedUrl('javascript:alert(1)')&&!approvedUrl('https://u:p@example.com')&&!approvedUrl(null));check('safe WhatsApp encoder',whatsappUrl('bad','hello')===null&&decodeURIComponent(whatsappUrl('5519992977109','a & b')).endsWith('a & b'));
 check('reject incomplete and arbitrary qualification',fleetSummary({})===null&&fleetSummary({...answer,segment:'<script>'})===null);
 const layouts=[];for(const width of [320,360,390,768,1024,1440]){await page.setViewportSize({width,height:1000});await page.goto(url);await page.locator('#fleet-step input').first().waitFor();await page.evaluate(()=>document.fonts.ready);const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);check(`no horizontal overflow ${width}`,!overflow);const axe=await new AxeBuilder({page}).analyze();check(`axe zero violations ${width}`,axe.violations.length===0);layouts.push({width,violations:axe.violations,passes:axe.passes.length});if(width===390||width===1440){await page.screenshot({path:`docs/evidence/${width===390?'mobile':'desktop'}-${width}.png`,fullPage:true});await page.screenshot({path:`docs/evidence/${width===390?'mobile':'desktop'}-hero-${width}.png`});}}
 await page.setViewportSize({width:390,height:844});await page.goto(url);for(let i=0;i<4;i++){await page.getByRole('radio',{name:steps[i].options[0],exact:true}).check();await page.locator('#fleet-next').click();}await page.locator('#fleet-result').screenshot({path:'docs/evidence/mobile-fleet-result.png'});
 await page.locator('#fleet-contact').click();const modalAxe=await new AxeBuilder({page}).analyze();check('result dialog accessible mobile',modalAxe.violations.length===0);await page.keyboard.press('Escape');
 await page.reload();check('reload clears fleet state',await page.locator('#fleet-step input:checked').count()===0);await page.getByRole('button',{name:'Elétrico',exact:true}).click();check('mobile filter functional',await page.locator('#model-name').innerText()==='Kangoo E-Tech');
 await page.emulateMedia({reducedMotion:'reduce'});check('reduced motion respected',await page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior==='auto'));
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});await nojs.route('**/*',route=>new URL(route.request().url()).origin===new URL(url).origin?route.continue():route.abort());const fallback=await nojs.newPage();await fallback.goto(url);check('static identity without JS',await fallback.locator('h1').isVisible());check('static catalog without JS',(await fallback.locator('#garage noscript').innerText()).includes('Kangoo E-Tech'));await nojs.close();
 check('no JS/console errors',errors.length===0);check('no external request attempts',blocked.length===0);
 await writeFile('docs/evidence/acceptance.json',JSON.stringify({measuredAt:new Date().toISOString(),browser:await browser.version(),base:url,passed:results.length,checks:results,errors,blocked,layouts,limitations:'Chromium Linux. No physical device. Native share mocked; external requests blocked. Browser extension timed out; cloud localhost connection refused.'},null,2));console.log(JSON.stringify({passed:results.length,errors,blocked,layouts},null,2));
}finally{await browser.close();server.close();}
