import {readFile} from 'node:fs/promises';
import {connectChannels,validConnectURL} from '../assets/js/data/contacts.js';
import {connectPresentation} from '../src/data/connect.js';
export async function prepareConnect({reviewLocal}){
 connectPresentation.local=reviewLocal;
 connectPresentation.candidates={channels:{},domainIntent:{url:null}};
 for(const c of Object.values(connectChannels))if(c.url&&!c.disclosureApproved)throw Error(`Pending address in public config: ${c.id}`);
 if(!reviewLocal)return;
 try{
  const privateConfig=JSON.parse(await readFile('.local-review/connect-candidates.json','utf8'));
  for(const[id,address]of Object.entries(privateConfig.channels))if(address&&!validConnectURL(id,address))throw Error(`Invalid private candidate: ${id}`);
  connectPresentation.candidates=privateConfig;
 }catch(error){if(error.code!=='ENOENT')throw error;}
}
