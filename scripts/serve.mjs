import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {publication} from '../assets/js/config.js';
export function startServer(port=0,{reviewLocal=false}={}){const root=resolve(reviewLocal?'.local-review/site':'site');const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.woff2':'font/woff2','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.ico':'image/x-icon'};return new Promise(resolvePromise=>{const server=createServer(async(req,res)=>{
 try{const url=new URL(req.url,'http://localhost');if(!url.pathname.startsWith(publication.expectedBase)){res.writeHead(404);res.end('Not found');return;}
 let relative=decodeURIComponent(url.pathname.slice(publication.expectedBase.length));if(!relative)relative='index.html';const file=resolve(root,relative);
 if(!file.startsWith(root+sep)){res.writeHead(403);res.end();return;}if(!(await stat(file)).isFile())throw Error();const data=await readFile(file);res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Cache-Control':'no-store'});res.end(data);
 }catch{res.writeHead(404);res.end('Not found');}
 });server.listen(port,'127.0.0.1',()=>resolvePromise({server,url:`http://127.0.0.1:${server.address().port}${publication.expectedBase}`}));});}
if(process.argv[1]===new URL(import.meta.url).pathname){const {url}=await startServer(Number(process.env.PORT)||4173,{reviewLocal:process.argv.includes('--review-local')});console.log(url);}
