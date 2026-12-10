import assert from 'node:assert/strict';
import {installPrivacyNotice} from '../assets/js/privacy-notice.js';
import {noticePolicy} from '../assets/js/consent.js';
const key=noticePolicy.storageKey;
const setup=({open=false,stored=null,blocked=false}={})=>{
  const data=new Map(stored===null?[]:[[key,stored]]);
  const notice={hidden:true,contains:node=>node===dismiss};
  const dismiss=new EventTarget(), intro=new EventTarget(), main={focus(){document.activeElement=main;}};
  intro.open=open;
  globalThis.document={activeElement:main,querySelector:selector=>({'#privacy-notice':notice,'#privacy-notice-dismiss':dismiss,'#signature-intro':intro,'#conteudo':main}[selector])};
  globalThis.window=new EventTarget();
  globalThis.localStorage={getItem:k=>{if(blocked)throw Error('blocked');return data.get(k)??null;},setItem:(k,v)=>{if(blocked)throw Error('blocked');data.set(k,v);}};
  installPrivacyNotice();
  return {data,notice,dismiss,intro,main};
};
let n=0;const check=(name,v)=>{assert.ok(v,name);n++;console.log('OK '+name)};
let s=setup({open:true});check('hidden during opening',s.notice.hidden);s.intro.open=false;s.intro.dispatchEvent(new Event('close'));check('visible after opening',!s.notice.hidden);check('no storage before action',s.data.size===0);check('no focus theft',document.activeElement===s.main);document.activeElement=s.dismiss;s.dismiss.dispatchEvent(new Event('click'));check('dismissed',s.notice.hidden);check('focus returned',document.activeElement===s.main);check('only acknowledgement stored',s.data.size===1&&s.data.get(key)==='1');s=setup({stored:'1'});check('persisted on next visit',s.notice.hidden);s=setup({stored:'invalid'});check('invalid value does not suppress',!s.notice.hidden);s=setup();s.data.set(key,'1');let event=new Event('storage');Object.defineProperty(event,'key',{value:key});window.dispatchEvent(event);check('cross-tab storage change hides',s.notice.hidden);s.data.delete(key);window.dispatchEvent(event);check('cross-tab removal shows',!s.notice.hidden);s.data.set(key,'1');window.dispatchEvent(new Event('pageshow'));check('pageshow refreshes',s.notice.hidden);s=setup({blocked:true});check('blocked storage shows',!s.notice.hidden);s.dismiss.dispatchEvent(new Event('click'));check('blocked storage can dismiss',s.notice.hidden);check('blocked storage writes nothing',s.data.size===0);console.log(`${n} checks passed`);
