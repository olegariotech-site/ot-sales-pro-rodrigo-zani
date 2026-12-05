import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
export async function launchOptions(){
 const args=['--no-sandbox','--disable-dev-shm-usage'];
 if(process.env.CHROME_PATH)return{executablePath:process.env.CHROME_PATH,args};
 if(existsSync(chromium.executablePath()))return{executablePath:chromium.executablePath(),args};
 const {default:packaged}=await import('@sparticuz/chromium');return{executablePath:await packaged.executablePath(),args:packaged.args};
}
