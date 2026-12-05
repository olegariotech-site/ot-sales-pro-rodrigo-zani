import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
export async function launchOptions({remote=false}={}){
 const proxy=remote&&process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined;
 const args=['--no-sandbox','--disable-dev-shm-usage'];
 if(process.env.CHROME_PATH)return{executablePath:process.env.CHROME_PATH,args,...(proxy?{proxy}: {})};
 if(existsSync(chromium.executablePath()))return{executablePath:chromium.executablePath(),args,...(proxy?{proxy}: {})};
 const {default:packaged}=await import('@sparticuz/chromium');return{executablePath:await packaged.executablePath(),args:packaged.args,...(proxy?{proxy}: {})};
}
