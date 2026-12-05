import {writeFile,mkdir} from 'node:fs/promises';
import {launch} from 'chrome-launcher';
import lighthouse from 'lighthouse';
import {startServer} from './serve.mjs';
import {launchOptions} from '../tests/browser.mjs';
import {publication} from '../assets/js/data/publication.js';
const review=process.argv.includes('--review');
const remote=process.argv.find(arg=>arg.startsWith('--url='))?.slice(6);
if(remote&&remote!==publication.previewUrl)throw Error('Only the approved preview can be measured.');
const mode=remote?'published':review?'local-photography':'local-public';
const out=`../v${publication.version.replaceAll('.','')}-evidence/${mode}`;await mkdir(out,{recursive:true});
const local=remote?null:await startServer(0,{reviewLocal:review});let chrome;
try{
 const options=await launchOptions({remote:Boolean(remote)});chrome=await launch({chromePath:options.executablePath,chromeFlags:[...options.args,'--headless',...(options.proxy?['--proxy-server='+options.proxy.server]:[])]});
 const r=await lighthouse(remote||local.url,{port:chrome.port,output:['json','html'],onlyCategories:['performance','accessibility','best-practices'],logLevel:'error'});
 await writeFile(`${out}/lighthouse-mobile.json`,r.report[0]);await writeFile(`${out}/lighthouse-mobile.html`,r.report[1]);
 const summary={mode,url:r.lhr.finalDisplayedUrl,measuredAt:r.lhr.fetchTime,lighthouseVersion:r.lhr.lighthouseVersion,browser:r.lhr.environment,config:r.lhr.configSettings,scores:Object.fromEntries(Object.entries(r.lhr.categories).map(([k,v])=>[k,Math.round(v.score*100)])),metrics:Object.fromEntries(['first-contentful-paint','largest-contentful-paint','cumulative-layout-shift','total-blocking-time','speed-index'].map(id=>[id,{value:r.lhr.audits[id].numericValue,display:r.lhr.audits[id].displayValue}])),network:{root:r.lhr.audits['network-requests']?.details?.items?.[0],serverResponseMs:r.lhr.audits['server-response-time']?.numericValue,observed:r.lhr.audits.metrics?.details?.items?.[0]},warnings:r.lhr.runWarnings,limitations:'One mobile laboratory run per distinct target. Public preview excludes all unapproved images; local photography mode is separate and cannot describe the public release. No physical device measurement.'};
 await writeFile(`${out}/lighthouse-summary.json`,JSON.stringify(summary,null,2));
 console.log(JSON.stringify({mode,scores:summary.scores,metrics:summary.metrics,warnings:summary.warnings}));
}finally{if(chrome)await chrome.kill();local?.server.close();}
