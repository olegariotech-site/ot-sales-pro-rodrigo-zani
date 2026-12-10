import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {startServer} from '../scripts/serve.mjs';
import {launchOptions} from './browser.mjs';
import {noticePolicy} from '../assets/js/consent.js';
const out='.local-review/v041-evidence';
await mkdir(out,{recursive:true});
const {server,url}=await startServer();
const browser=await chromium.launch(await launchOptions());
const external=[],errors=[],checks=[];
const check=(name,value)=>{assert.ok(value,name);checks.push(name);};
async function context(options={}){
 const ctx=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',...options});
 await ctx.route('**/*',route=>{if(new URL(route.request().url()).origin===new URL(url).origin)return route.continue();external.push(route.request().url());return route.abort();});
 ctx.on('page',page=>page.on('pageerror',error=>errors.push(error.message)));
 return ctx;
}
try{
 for(const [width,height] of [[320,568],[390,844],[768,600],[1440,900],[667,320]]){
  const ctx=await context({viewport:{width,height}});const page=await ctx.newPage();await page.goto(url);
  const notice=page.locator('#privacy-notice');await notice.waitFor({state:'visible'});
  check('Fresh notice '+width,await notice.getByRole('button',{name:'Entendi'}).isVisible());
  check('No storage before action '+width,await page.evaluate(()=>localStorage.length===0&&document.cookie===''));
  check('Geometry '+width,await page.evaluate(()=>{const r=document.querySelector('#privacy-notice').getBoundingClientRect(),w=document.querySelector('#floating-whatsapp').getBoundingClientRect();return r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&(r.right<=w.left||r.bottom<=w.top||r.left>=w.right||r.top>=w.bottom)&&document.elementFromPoint(w.x+w.width/2,w.y+w.height/2)?.closest('#floating-whatsapp')&&document.documentElement.scrollWidth<=innerWidth;}));
  check('No modal '+width,await page.locator('dialog[open]').count()===0);
  check('Links '+width,(await notice.locator('a').evaluateAll(a=>a.map(x=>x.getAttribute('href')))).join('|')==='/privacidade/|/cookies/|/preferencias/');
  if(width===390||width===1440){await page.screenshot({path:out+'/notice-'+width+'.png'});const axe=await new AxeBuilder({page}).include('#privacy-notice').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();check('Accessibility '+width,axe.violations.length===0);}
  await notice.getByRole('button',{name:'Entendi'}).focus();await page.keyboard.press('Enter');
  check('Keyboard dismissal '+width,await notice.isHidden()&&await page.evaluate(()=>document.activeElement.id==='conteudo'));
  check('Acknowledgement only '+width,await page.evaluate(key=>localStorage.length===1&&localStorage.getItem(key)==='1'&&document.cookie==='',noticePolicy.storageKey));
  await page.reload();await page.locator('#fleet-step input').first().waitFor();check('Persists '+width,await notice.isHidden());
  await page.goto(new URL('/privacidade/',url).href);await page.waitForLoadState('load');check('Shared state '+width,await notice.isHidden());await ctx.close();
 }
 const introCtx=await context({reducedMotion:'no-preference'});await introCtx.addInitScript(()=>{Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>8});Object.defineProperty(navigator,'deviceMemory',{get:()=>8});});const p=await introCtx.newPage();await p.goto(url);await p.locator('#signature-intro[open]').waitFor();check('Hidden during intro',await p.locator('#privacy-notice').isHidden());await p.locator('#privacy-notice').waitFor({state:'visible'});check('Shown after intro',await p.locator('#signature-intro').isHidden());await introCtx.close();
 const direct=await context();const a=await direct.newPage();await a.goto(new URL('/cookies/',url).href);await a.locator('#privacy-notice').waitFor({state:'visible'});const b=await direct.newPage();await b.goto(url);await b.locator('#privacy-notice').waitFor({state:'visible'});await a.getByRole('button',{name:'Entendi'}).click();await b.locator('#privacy-notice').waitFor({state:'hidden'});check('Direct institutional entry and cross-tab sync',true);await direct.close();
 const blocked=await context();await blocked.addInitScript(()=>{Storage.prototype.getItem=()=>{throw Error('blocked')};Storage.prototype.setItem=()=>{throw Error('blocked')};});const c=await blocked.newPage();await c.goto(url);await c.locator('#privacy-notice').waitFor({state:'visible'});await c.getByRole('button',{name:'Entendi'}).click();check('Blocked storage can dismiss',await c.locator('#privacy-notice').isHidden());await blocked.close();
 const nojs=await context({javaScriptEnabled:false});const d=await nojs.newPage();await d.goto(url);check('Without JS notice stays hidden and institutional links work',await d.locator('#privacy-notice').isHidden()&&await d.locator('footer a[href="/cookies/"]').count()===1);await nojs.close();
 check('No external requests or runtime errors',external.length===0&&errors.length===0);
 console.log(JSON.stringify({checks:checks.length,external,errors}));
}finally{await browser.close();server.close();}
