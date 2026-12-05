import {writeFile,mkdir} from 'node:fs/promises';
import {launch} from 'chrome-launcher';
import lighthouse from 'lighthouse';
import {startServer} from './serve.mjs';
import {publication} from '../assets/js/config.js';
import {launchOptions} from '../tests/browser.mjs';
const release=publication.version.replaceAll('.','');
const out=`.local-review/v${release}/evidence`;await mkdir(`docs/v${release}`,{recursive:true});await mkdir(out,{recursive:true});
const {server,url}=await startServer(0,{reviewLocal:true});let chrome;
try{const options=await launchOptions();chrome=await launch({chromePath:options.executablePath,chromeFlags:[...options.args,'--headless']});
 const r=await lighthouse(url,{port:chrome.port,output:['json','html'],onlyCategories:['performance','accessibility','best-practices'],logLevel:'error'});
 await writeFile(`${out}/lighthouse-mobile.json`,r.report[0]);await writeFile(`${out}/lighthouse-mobile.html`,r.report[1]);
 const summary={mode:'local-review with photographs',measuredAt:r.lhr.fetchTime,lighthouseVersion:r.lhr.lighthouseVersion,browser:r.lhr.environment,config:r.lhr.configSettings,scores:Object.fromEntries(Object.entries(r.lhr.categories).map(([k,v])=>[k,Math.round(v.score*100)])),metrics:Object.fromEntries(['first-contentful-paint','largest-contentful-paint','cumulative-layout-shift','total-blocking-time','speed-index'].map(id=>[id,{value:r.lhr.audits[id].numericValue,display:r.lhr.audits[id].displayValue}])),failedAudits:Object.entries(r.lhr.audits).filter(([,a])=>a.score!==null&&a.score<1).map(([id,a])=>({id,title:a.title,score:a.score,display:a.displayValue})),limitations:'Single local laboratory mobile run; no production or physical device measurement. Full reports contain photo thumbnails and stay outside the public repository.'};
 await writeFile(`docs/v${release}/lighthouse-summary.json`,JSON.stringify(summary,null,2));console.log(JSON.stringify(summary,null,2));
}finally{if(chrome)await chrome.kill();server.close();}
