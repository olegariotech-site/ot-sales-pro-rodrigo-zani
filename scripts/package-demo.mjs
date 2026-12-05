import {readFile,writeFile,mkdir,readdir,rm,cp} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {posix,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {connectChannels} from '../assets/js/data/contacts.js';
import {publication} from '../assets/js/data/publication.js';
const root='.local-review/site',out=`.local-review/demo-v${publication.version.replaceAll('.','')}`;
const sourceHTML=await readFile(`${root}/index.html`,'utf8');
if(!sourceHTML.includes('data-build="local-review"'))throw Error('Build the local review first.');
const candidates=JSON.parse(await readFile('.local-review/connect-candidates.json','utf8'));
const core=JSON.parse(await readFile('config/public-files.json','utf8'));
const mime={'.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.ico':'image/x-icon','.svg':'image/svg+xml','.woff2':'font/woff2'};
const dataURL=async path=>`data:${mime[posix.extname(path)]};base64,${(await readFile(`${root}/${path}`)).toString('base64')}`;
const walk=async dir=>{const files=[];for(const e of await readdir(`${root}/${dir}`,{withFileTypes:true})){const p=`${dir}/${e.name}`;files.push(...e.isDirectory()?await walk(p):[p]);}return files.sort();};
const resources={};for(const path of [...await walk('assets/images'),'assets/favicon.svg'])resources[`./${path}`]=await dataURL(path);
const font=await dataURL('assets/fonts/manrope-latin.woff2');
const inlineResources=text=>text.replace(/\.\/assets\/images\/[a-zA-Z0-9/_-]+\.(?:webp|png|jpg|ico)/g,path=>{if(!resources[path])throw Error(`Missing embedded resource: ${path}`);return resources[path];});
const inlineCSS=text=>text.replace(/url\(['"]?(?:\.\.\/|\.\/assets\/)fonts\/manrope-latin\.woff2['"]?\)/g,`url('${font}')`);
const {mediaSlots}=await import(pathToFileURL(resolve(root,'assets/js/data/media.js')).href);
const dynamicPaths=new Set(Object.entries(mediaSlots).filter(([key])=>/^(master-|kangoo)/.test(key)).flatMap(([,slot])=>slot.asset?[...slot.asset.desktop,...slot.asset.mobile].map(v=>v.src):[]));
const dynamicResources=Object.fromEntries([...dynamicPaths].map(path=>[path,resources[path]]));
const modules={};
for(const path of core.filter(path=>path.endsWith('.js'))){
 let code=await readFile(`${root}/${path}`,'utf8');
 if(path==='assets/js/data/media.js'){
  if(!code.includes('export const mediaResources={};'))throw Error('Embedded media contract changed.');
  code=code.replace('export const mediaResources={};',`export const mediaResources=Object.freeze(${JSON.stringify(dynamicResources)});`);
 }
 // Static native ESM graph: rewrite only explicit relative import/re-export declarations.
 code=code.replace(/^(\s*(?:import|export)\s+[^;\n]*?\sfrom\s*)(['"])(\.[^'"]+)\2/gm,(_,prefix,quote,relative)=>{
  const target=posix.normalize(posix.join(posix.dirname(path),relative));if(!core.includes(target))throw Error(`Unlisted module: ${target}`);return `${prefix}${quote}ot/${target}${quote}`;
 });
 if(/\bfrom\s*['"]\./.test(code))throw Error(`Unsupported relative module declaration: ${path}`);
 modules[`ot/${path}`]=`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
}
const importMap=JSON.stringify({imports:modules}),bootstrap="import 'ot/assets/js/app.js';";
const sha=text=>createHash('sha256').update(text).digest('base64');
let html=sourceHTML.replace(/<link rel="(?:preload|modulepreload)"[^>]*>/g,'');
for(const path of core.filter(path=>path.endsWith('.css'))){const css=inlineCSS(await readFile(`${root}/${path}`,'utf8'));html=html.replace(`<link rel="stylesheet" href="./${path}">`,`<style>${css}</style>`);}
html=inlineResources(html).replace('<script type="module" src="./assets/js/app.js"></script>',`<script type="importmap">${importMap}</script><script type="module">${bootstrap}</script>`);
html=html.replace(/<meta http-equiv="Content-Security-Policy" content="[^"]*">/,`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; font-src data:; style-src 'unsafe-inline'; script-src data: 'sha256-${sha(importMap)}' 'sha256-${sha(bootstrap)}'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">`);
html=html.replace('href="./social-preview.html"','href="./CAPA_E_COMPARTILHAMENTO.html"').replace('Homologação local · direitos pendentes','Demonstração local · acervo em homologação');
let social=await readFile(`${root}/social-preview.html`,'utf8');const socialCSS=inlineCSS(await readFile(`${root}/social-preview.css`,'utf8'))+'a{color:#f5f5f5;outline-offset:4px}';
social=inlineResources(social).replace('<link rel="stylesheet" href="./social-preview.css">',`<style>${socialCSS}</style>`).replace("default-src 'self'; img-src 'self'; style-src 'self'; font-src 'self'; script-src 'none'; connect-src 'none'; form-action 'none'","default-src 'none'; img-src data:; style-src 'unsafe-inline'; font-src data:; script-src 'none'; connect-src 'none'; form-action 'none'").replace('<main>','<main><a href="./ABRIR_DEMO.html">Voltar à demonstração</a>');
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
await writeFile(`${out}/ABRIR_DEMO.html`,html);await writeFile(`${out}/CAPA_E_COMPARTILHAMENTO.html`,social);
const intended=candidates.domainIntent;
await writeFile(`${out}/LEIA-ME.txt`,`OT SALES PRO V${publication.version} - APRESENTAÇÃO LOCAL CONTROLADA\n\n1. Extraia TODO o ZIP em uma pasta do notebook (Extrair Tudo no Windows).\n2. Abra ABRIR_DEMO.html no Edge ou Chrome atualizado, fora do ZIP.\n3. Não exige instalação, extensões, servidor ou internet para as fotos, Garage e diagnóstico.\n4. Perfis sociais e WhatsApp autorizados abrem somente por clique e precisam de internet. A mensagem é revisada antes; o envio final depende de você no WhatsApp. Nos testes, não abra serviços externos nem envie mensagens reais.\n5. vCard inclui telefone autorizado e URL da prévia. Smart Share copia a apresentação com o link público; não compartilha este arquivo privado ou suas fotos.\n6. Mantenha CAPA_E_COMPARTILHAMENTO.html na mesma pasta. Feche as abas para encerrar.\n\nO pacote completo contém materiais Renault, entregas e capa ainda pendentes de liberação pública. Uso restrito à conferência local pela direção e pelo Rodrigo. Não hospedar nem subir este pacote no GitHub. A placa da entrega02 foi protegida em cópia derivada; direitos das outras pessoas e do fotógrafo ainda precisam de confirmação.\n\nURL demonstrativa autorizada: ${publication.previewUrl}\nDOMÍNIO APENAS PRETENDIDO: ${intended.url}\nNão registrado segundo a direção; consulta de disponibilidade informada em ${intended.availabilityReportedAt}, não refeita nesta missão. Nenhum registro/DNS ou QR definitivo.\n\nValidado em Chromium158/Linux. Conferir fisicamente no notebook antes da reunião.\n`);
await writeFile(`${out}/ROTEIRO_COMERCIAL.md`,`# Apresentação em5-7 minutos\n\n1. Mostre a identidade RZ, retrato autorizado e a mensagem comercial.\n2. Explore o Hero, as entregas e as aplicações na demonstração local. Esclareça que direitos pendentes impedem sua divulgação pública. Não invente clientes, datas ou resultados.\n3. Selecione uma missão e complete as quatro etapas do diagnóstico. Nada é enviado automaticamente.\n4. Selecione dois modelos e suas vistas no Garage. A ficha acompanha o modelo. Cinco vistas continuam em atualização por correspondência insuficiente.\n5. Prepare o WhatsApp e revise o resumo. O botão apenas abre o texto na plataforma após clique; não envia ao Rodrigo automaticamente. Não enviar mensagens reais em testes.\n6. Mostre LinkedIn, Instagram e Facebook: navegação autorizada por clique. Threads continua pendente.\n7. Salve o vCard com telefone autorizado; copie o link da prévia pelo Smart Share. Veja a capa candidata na página local.\n8. Explique o funil OT independente, cujo canal ainda não foi ativado.\n9. Registre somente as pendências remanescentes e a conferência final do Rodrigo.\n`);
await writeFile(`${out}/CHECKLIST_RODRIGO.md`,`# Conferência final e pendências remanescentes\n\nJá confirmados pela direção: divulgação RZ, consentimento do retrato, telefone/vCard, navegação LinkedIn/Instagram/Facebook e WhatsApp por ação do visitante. Não é necessário repetir essas autorizações.\n\n- [ ] Conferir dados históricos e composição visual final.\n- [ ] Obter permissão específica para reprodução das24 fotografias Renault neste site/escopo.\n- [ ] Confirmar direitos fotográficos e consentimentos das outras pessoas nas4 entregas.\n- [ ] Conferir a cópia de proteção da placa02, com original preservado.\n- [ ] Substituir as cinco vistas de correspondência insuficiente pelos materiais corretos.\n- [ ] Regularizar os elementos restantes da capa antes de liberar OG público.\n- [ ] Conferir Threads ou mantê-lo omitido.\n- [ ] Definir futuramente domínio/QR e resolver exposição histórica dos originais no Git público.\n- [ ] Conferir a apresentação no notebook e a separação dos dois funis.\n\nRodrigo: ____________________ Data: __________\nDireção OT: _________________\n`);
const csv=['canal,endereco,identificacao,homologacao,divulgacao,navegacao,ativacao,escopo'];
for(const c of Object.values(connectChannels))csv.push([c.label,candidates.channels[c.id]||'',c.identified?'Identificado':'Candidato em conferencia',c.homologated?'Aprovada':'Pendente',c.disclosureApproved?'Autorizada':'Pendente',c.navigationApproved?'Autorizada':'Pendente',c.activationApproved?'Manual autorizada':'Sem ativacao comercial',c.authorizationScope||'Pendente'].map(x=>'"'+x.replaceAll('"','""')+'"').join(','));
await writeFile(`${out}/CONFIGURACAO_LOCAL.json`,JSON.stringify(candidates,null,2));
await writeFile(`${out}/CANAIS_E_AUTORIZACOES.csv`,'\ufeff'+csv.join('\n')+'\n');
try{const privacy=JSON.parse(await readFile('.local-review/privacy/manifest.json','utf8'));if(createHash('sha256').update(await readFile(privacy.derivative)).digest('hex')!==privacy.derivativeSha256)throw Error('Privacy derivative changed.');await cp(privacy.derivative,`${out}/ENTREGA_02_PLACA_PROTEGIDA.png`);await writeFile(`${out}/PRIVACIDADE_ENTREGA_02.json`,JSON.stringify(privacy,null,2));}catch(error){if(error.code!=='ENOENT')throw error;}
const sourceHead=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
await writeFile(`${out}/MANIFESTO_DEMO.json`,JSON.stringify({version:publication.version,sourceHead,base:'653c02a92fbdcc8c8941d4db745c76667ca144b5',mode:'private-offline-demo',mainBytes:Buffer.byteLength(html),mainSha256:createHash('sha256').update(html).digest('hex'),moduleCount:Object.keys(modules).length,embeddedResourceCount:Object.keys(resources).length,channelsActivated:true,automaticMessages:false,externalNavigation:'authorized-user-initiated-only',publicationApproved:false,intendedDomain:intended,restrictions:'Private controlled presentation. No original source assets, backend, service worker, automatic messages, publication or native share. Approved external destinations require an explicit visitor click.'},null,2));
console.log(JSON.stringify({out,mainBytes:Buffer.byteLength(html),modules:Object.keys(modules).length,resources:Object.keys(resources).length}));
