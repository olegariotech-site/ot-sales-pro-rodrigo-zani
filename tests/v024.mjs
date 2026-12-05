import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {startServer} from '../scripts/serve.mjs';
import {launchOptions} from './browser.mjs';
import {connectChannels,authorizedConnect,validConnectURL,channels,ot} from '../assets/js/data/contacts.js';
import {publication,profile} from '../assets/js/config.js';
import {catalog} from '../assets/js/catalog.js';
import {vcard,shareText,approvedPublicUrl} from '../assets/js/share.js';
const out='../v024-evidence';await mkdir(out,{recursive:true});
const privateConfig=JSON.parse(await readFile('.local-review/connect-candidates.json','utf8'));
const checks=[],errors=[],external=[],popups=[],native=[],layouts=[],offlineSelections=[];
const check=(name,ok)=>{assert.ok(ok,name);checks.push(name);};
const allAssets=[...JSON.parse(await readFile('config/photography.json','utf8')).assets,...JSON.parse(await readFile('config/branding-social.json','utf8')).assets];
check('35 source assets preserved in separate inventories',allAssets.length===35);
for(const a of allAssets)check(`original intact ${a.path}`,createHash('sha256').update(await readFile(a.path)).digest('hex')===a.sha256);
for(const c of Object.values(connectChannels)){
 check(`${c.id} four independent authorization states`,['identified','homologated','disclosureApproved','activationApproved'].every(k=>typeof c[k]==='boolean'));
 check(`${c.id} remains inactive and without public address`,!authorizedConnect(c)&&!c.homologated&&!c.disclosureApproved&&!c.activationApproved&&c.url===null);
 check(`${c.id} private candidate syntax valid without network`,validConnectURL(c.id,privateConfig.channels[c.id]));
 const approved={...c,identified:true,homologated:true,disclosureApproved:true,activationApproved:true,url:privateConfig.channels[c.id]};
 check(`${c.id} complete unit fixture authorizes only in memory`,authorizedConnect(approved));
 for(const flag of ['identified','homologated','disclosureApproved','activationApproved'])check(`${c.id} missing ${flag} blocks fixture`,!authorizedConnect({...approved,[flag]:false}));
}
check('Threads remains optional candidate',!connectChannels.threads.identified&&connectChannels.threads.optional);
check('intended domain never becomes approved public URL',publication.publicUrl===null&&!publication.publicUrlApproved&&!approvedPublicUrl()&&!privateConfig.domainIntent.registered);
check('vCard and share text omit pending phone and intended URL',!vcard().includes('TEL;')&&!vcard().includes('URL:')&&!shareText().includes(privateConfig.domainIntent.url));
const files=async dir=>{const result=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=`${dir}/${e.name}`;result.push(...e.isDirectory()?await files(p):[p]);}return result;};
const publicFiles=await files('site');const text=(await Promise.all(publicFiles.filter(p=>!p.endsWith('.woff2')).map(p=>readFile(p,'utf8')))).join('\n');
for(const[id,address]of Object.entries(privateConfig.channels))check(`pending ${id} address absent from entire public payload`,!text.includes(address)&&!text.includes(new URL(address).pathname));
check('intended domain absent from public payload',!text.includes(new URL(privateConfig.domainIntent.url).hostname));
check('no pending photographs or branding copied to public output',!publicFiles.some(p=>p.includes('/assets/images/')));
check('public OG/Twitter and definitive QR still blocked',!/<meta (?:property="og:|name="twitter:)/.test(await readFile('site/index.html','utf8'))&&!text.includes(privateConfig.domainIntent.url));
const pkg='.local-review/demo-v024';const mainPath=resolve(pkg,'ABRIR_DEMO.html'),offlineURL=pathToFileURL(mainPath).href;
const html=await readFile(mainPath,'utf8');
check('offline entry uses native local import map, not external runtime',html.includes('type="importmap"')&&html.includes('data:text/javascript;base64,')&&!/<script[^>]+src=/.test(html));
check('offline CSP prohibits connections and non-data images',html.includes("connect-src 'none'")&&html.includes('img-src data:'));
check('no original files or node_modules bundled',!(await files(pkg)).some(p=>/node_modules|\.webp$|\.png$|\.ico$|\.jpg$/.test(p)));
const pub=await startServer(),local=await startServer(0,{reviewLocal:true});const b=await chromium.launch(await launchOptions());
try{
 const ctx=await b.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(['http:','https:'].includes(u.protocol)&&![new URL(pub.url).origin,new URL(local.url).origin].includes(u.origin)){external.push(u.href);return r.abort();}return r.continue();});
 await ctx.addInitScript(()=>{window.__copies=[];window.__nativeShares=[];Object.defineProperty(navigator,'share',{configurable:true,value:async x=>window.__nativeShares.push(x)});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>window.__copies.push(text)}});window.open=()=>{throw Error('Native popup attempted');};});
 const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message.slice(0,200)));p.on('popup',popup=>{popups.push('unexpected');popup.close();});
 await p.goto(pub.url);await p.locator('#fleet-step input').first().waitFor();check('public channel UI exists without candidate addresses',await p.locator('[data-smart-connect]').count()===2&&await p.locator('.connect-address').count()===0);check('Threads omitted from public presentation',await p.locator('[data-connect="threads"]').count()===0);
 for(const width of[320,390,768,1024,1440]){
  await p.setViewportSize({width,height:width===1440?1000:844});await p.goto(local.url);await p.evaluate(()=>document.fonts.ready);
  check(`channel states rendered in two professional areas ${width}`,await p.locator('[data-smart-connect]').count()===2&&await p.locator('[data-connect]').count()===8);
  check(`no public-like social href in local review ${width}`,await p.locator('a[href*="instagram"],a[href*="facebook"],a[href*="linkedin"],a[href*="threads"],a[href*="wa.me"]').count()===0);
  check(`closed layout no overflow ${width}`,await p.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
  await p.locator('#atendimento [data-connect="linkedin"] summary').focus();await p.keyboard.press('Enter');check(`keyboard channel inspection ${width}`,await p.locator('#atendimento [data-connect="linkedin"]').getAttribute('open')!==null);
  const visible=await p.locator('#atendimento [data-connect="linkedin"] .connect-detail').innerText();check(`identification and three pending stages visible ${width}`,visible.includes('Identificado pela direção')&&visible.includes('Não autorizada')&&visible.includes('Desativada'));
  const axe=await new AxeBuilder({page:p}).analyze();check(`axe zero violations ${width}`,axe.violations.length===0||(console.log(JSON.stringify(axe.violations)),false));check(`expanded layout no overflow ${width}`,await p.evaluate(()=>document.documentElement.scrollWidth===innerWidth));layouts.push({width,axeViolations:axe.violations.length});
  if(width===390||width===1440){await p.locator('#atendimento').screenshot({path:`${out}/connect-${width}.png`});await p.locator('#atendimento [data-connect="linkedin"] summary').click();await p.evaluate(async()=>{for(const img of document.querySelectorAll('img')){img.loading='eager';await img.decode();}});await p.screenshot({path:`${out}/viewport-${width}.png`});await p.screenshot({path:`${out}/full-${width}.png`,fullPage:true});await p.locator('.professional-footer').screenshot({path:`${out}/footer-${width}.png`});}
 }
 await p.goto(offlineURL);await p.locator('#fleet-step input').first().waitFor();await p.evaluate(()=>document.fonts.ready);
 check('package boots directly from file without a server',p.url().startsWith('file:')&&await p.locator('h1').isVisible());
 check('offline images use embedded data URIs',await p.locator('#inicio img').evaluateAll(imgs=>imgs.every(i=>i.currentSrc.startsWith('data:'))));
 for(const model of catalog){await p.locator('[data-filter="Todos"]').click();await p.locator(`[data-model="${model.id}"]`).click();check(`offline technical panel synchronized: ${model.id}`,await p.locator('#model-technical details').getAttribute('data-technical-model')===model.id);for(const view of['exterior','gallery','interior']){await p.locator(`[data-view="${view}"]`).click();const key=model.id+'.'+view;const img=p.locator('#model-media img');if(await img.count()){await img.evaluate(i=>i.decode());check(`offline embedded Garage image ${key}`,(await img.getAttribute('src')).startsWith('data:image/webp;base64,'));offlineSelections.push({key,image:true});}else{check(`offline reserved view ${key}`,await p.locator('#model-media .media-placeholder').isVisible());offlineSelections.push({key,image:false});}}}
 check('exactly five Garage views remain blocked offline',offlineSelections.filter(s=>!s.image).length===5);
 await p.locator('#model-technical summary').click();await p.locator('#model-source').click();check('even official external link is blocked in demo',(await p.locator('#announcement').textContent()).includes('Abertura externa bloqueada'));
 await p.locator('#solucoes [data-mission="logistica"]').click();for(let i=0;i<4;i++){await p.locator('#fleet-step input').first().check();await p.locator('#fleet-next').click();}const summary=await p.locator('#fleet-summary').inputValue();await p.locator('#fleet-contact').click();check('diagnostic feeds contextual WhatsApp without sending',(await p.locator('#contact-message').inputValue())===summary&&await p.locator('#dialog-whatsapp').getAttribute('href')===null);await p.keyboard.press('Escape');
 await p.locator('[data-connect-whatsapp]').click();const automotive=await p.locator('#contact-message').inputValue();check('footer WhatsApp retains diagnostic context',automotive===summary);await p.keyboard.press('Escape');
 await p.locator('#ot-contact').click();check('B2B funnel remains separate',await p.locator('#contact-message').inputValue()===ot.message&&await p.locator('#contact-message').inputValue()!==automotive&&await p.locator('#dialog-whatsapp').getAttribute('href')===null);await p.keyboard.press('Escape');
 const downloadPromise=p.waitForEvent('download');await p.locator('#save-contact').click();const download=await downloadPromise;const card=await readFile(await download.path(),'utf8');check('offline vCard contains no phone or definitive URL',card.includes('BEGIN:VCARD')&&!card.includes('TEL;')&&!card.includes('URL:'));
 await p.locator('#share-profile').click();check('Smart Share shows local copy without native menu or domain',await p.locator('#share-fallback').isVisible()&&!(await p.locator('#share-fallback').inputValue()).includes(privateConfig.domainIntent.url)&&await p.evaluate(()=>window.__nativeShares.length===0));
 await p.locator('.local-social-preview').click();check('cover page is another offline file',p.url().endsWith('/CAPA_E_COMPARTILHAMENTO.html'));await p.locator('.card img').first().evaluate(i=>i.decode());check('cover and three conceptual cards work without internet',await p.locator('.card').count()===3&&await p.locator('.card img').evaluateAll(imgs=>imgs.every(i=>i.currentSrc.startsWith('data:'))));await p.getByRole('link',{name:'Voltar à demonstração'}).click();await p.locator('#fleet-step input').first().waitFor();check('cover returns safely to offline app',p.url().endsWith('/ABRIR_DEMO.html'));
 for(const width of[390,1440]){await p.setViewportSize({width,height:width===1440?1000:844});await p.goto(offlineURL);await p.locator('#fleet-step input').first().waitFor();await p.evaluate(async()=>{await document.fonts.ready;for(const i of document.querySelectorAll('img')){i.loading='eager';await i.decode();}});check(`offline layout no overflow ${width}`,await p.evaluate(()=>document.documentElement.scrollWidth===innerWidth));await p.screenshot({path:`${out}/offline-${width}.png`});if(width===390){await p.locator('.mobile-menu summary').focus();await p.keyboard.press('Enter');check('offline mobile menu opens by keyboard',await p.locator('.mobile-menu nav').isVisible());await p.keyboard.press('Escape');}}
 check('no unapproved channel/profile/publication gate opened',!profile.confirmed&&Object.values(connectChannels).every(c=>!authorizedConnect(c))&&!channels.ot.activationApproved&&!publication.publicUrlApproved);
 check('no JavaScript errors',errors.length===0);check('no external transmission or popup',external.length===0&&popups.length===0);
 const result={version:'0.2.4',base:'1ba2e78353cf7ec35f0cf647849625130f0da718',measuredAt:new Date().toISOString(),passed:checks.length,checks,layouts,offlineSelections,errors,external,popups,browser:await b.version(),offlineMainBytes:Buffer.byteLength(html),limitations:'Chromium 158 Linux. Browser extension could not reach environment loopback. Native offline import maps tested via file://; no physical Windows/macOS or smartphone test. No real channels or platforms opened. Local package includes pending materials for controlled presentation only.'};await writeFile('docs/v024/acceptance.json',JSON.stringify(result,null,2));console.log(JSON.stringify({passed:checks.length,errors,external,popups,layouts,offlineMainBytes:Buffer.byteLength(html)}));
}finally{await b.close();pub.server.close();local.server.close();}
