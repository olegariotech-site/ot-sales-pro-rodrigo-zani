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
await writeFile(`${out}/LEIA-ME.txt`,`OT SALES PRO V${publication.version} — DEMONSTRAÇÃO LOCAL CONTROLADA\n\n1. Extraia TODO o ZIP em uma pasta do notebook.\n2. Abra ABRIR_DEMO.html no Chrome ou Edge atualizado (botão direito > Abrir com).\n3. Não precisa instalar Node, Python, extensões, servidor ou publicar nada.\n4. A demonstração pode ser usada sem internet. A capa abre em outro HTML da mesma pasta.\n5. Para encerrar, feche as abas. Não renomeie os dois arquivos HTML.\n\nOs canais estão desativados. Os botões de WhatsApp apenas preparam uma mensagem local; os perfis autorizados abrem somente após clique, com internet. Compartilhar perfil copia/prepara texto com link da prévia demonstrativa, sem domínio definitivo e não abre o compartilhamento nativo. vCard baixa o contato com telefone autorizado do Rodrigo e link da prévia. Somente os destinos autorizados abrem por sua ação; links não aprovados permanecem bloqueados.\n\nDOMÍNIO PRETENDIDO: ${intended.url}\nNão registrado, segundo a direção. Consulta de disponibilidade informada pela OT em ${intended.availabilityReportedAt}; não refeita nesta missão. Não é URL pública aprovada; DNS e HTTPS não foram ativados. OG e QR definitivos continuam bloqueados.\n\nUso restrito à apresentação local controlada da direção OT. Não subir estes arquivos em hospedagem/GitHub e não divulgar os ativos antes das autorizações. O fonte/histórico público já contém os 35 originais: exposição pendente de regularização.\n\nValidado em Chromium 158 Linux. Executar a conferência física no notebook/Chrome ou Edge antes da reunião; não se alega teste neste equipamento.\n`);
await writeFile(`${out}/ROTEIRO_COMERCIAL.md`,`# Apresentação em 5–7 minutos\n\n1. Abra a página: nome, marca RZ, especialidade e indicadores históricos, com ressalvas.\n2. Mostre as entregas como acervo real informado; não atribua clientes ou resultados.\n3. Escolha uma missão empresarial e complete as quatro etapas do diagnóstico. Mostre que nada foi enviado.\n4. No Garage, selecione Kangoo E-Tech e uma Master. Abra a ficha: o modelo acompanha a escolha, sem dados técnicos inventados. Mostre uma vista em curadoria.\n5. Prepare o WhatsApp: revise o resumo contextualizado e feche. Não há envio nem link ativo.\n6. Confira LinkedIn/Instagram/Facebook na interface. Os links autorizados funcionam por clique quando há internet; o diagnóstico e as fotografias locais não precisam de conexão. Threads continua candidato.\n7. Mostre vCard com o telefone autorizado e Smart Share com link da prévia, sem domínio definitivo. Abra a capa conceitual e volte.\n8. Mostre o rodapé OT: é um funil separado, com mensagem própria e envio bloqueado.\n9. Termine com as aprovações necessárias e o domínio apenas pretendido.\n`);
await writeFile(`${out}/CHECKLIST_RODRIGO.md`,`# Aprovação pelo Rodrigo — preencher manualmente\n\n- [ ] Nome, cargo, Grupo Sinal/unidade e indicadores 25+/8/4 confirmados.\n- [ ] Identidade RZ, logos e favicons homologados; autorização de divulgação registrada.\n- [ ] Retrato e capa com auxílio de IA reconhecidos como não documentais; aparência/mensagem/veículo ilustrado homologados.\n- [ ] Direitos Renault/Grupo Sinal e demais ativos regularizados.\n- [ ] Consentimentos das pessoas, tratamento aprovado da placa da entrega 02 e cinco vistas pendentes resolvidos.\n- [ ] Para CADA canal no CSV: identificação conferida, homologação, divulgação e ativação aprovadas separadamente, com data/evidência.\n- [ ] Threads confirmado ou retirado.\n- [ ] WhatsApp e destinatário conferidos antes de qualquer autorização futura de envio.\n- [ ] Domínio registrado e endereço definitivo aprovado em uma missão futura; não aprovar OG/QR antes disso.\n- [ ] Módulo comercial OT e separação do atendimento automotivo aprovados.\n- [ ] Exposição dos 35 originais no repositório público regularizada antes da divulgação.\n- [ ] Pacote conferido fisicamente no notebook e navegador da apresentação, incluindo diagnóstico, Garage, capa e downloads.\n\nRodrigo: ____________________  Data: __________\nDireção OT: _________________\n\nEste checklist não ativa canais nem constitui autorização automática. Merge, publicação, domínio e rastreadores seguem fora desta missão.\n`);
const csv=['canal,endereco,identificacao,homologacao,divulgacao,navegacao,ativacao,escopo'];
for(const c of Object.values(connectChannels))csv.push([c.label,candidates.channels[c.id]||'',c.identified?'Identificado':'Candidato em conferencia',c.homologated?'Aprovada':'Pendente',c.disclosureApproved?'Autorizada':'Pendente',c.navigationApproved?'Autorizada':'Pendente',c.activationApproved?'Manual autorizada':'Sem ativacao comercial',c.authorizationScope||'Pendente'].map(x=>'"'+x.replaceAll('"','""')+'"').join(','));
await writeFile(`${out}/CONFIGURACAO_LOCAL.json`,JSON.stringify(candidates,null,2));
await writeFile(`${out}/CANAIS_E_AUTORIZACOES.csv`,'\ufeff'+csv.join('\n')+'\n');
try{const privacy=JSON.parse(await readFile('.local-review/privacy/manifest.json','utf8'));if(createHash('sha256').update(await readFile(privacy.derivative)).digest('hex')!==privacy.derivativeSha256)throw Error('Privacy derivative changed.');await cp(privacy.derivative,`${out}/ENTREGA_02_PLACA_PROTEGIDA.png`);await writeFile(`${out}/PRIVACIDADE_ENTREGA_02.json`,JSON.stringify(privacy,null,2));}catch(error){if(error.code!=='ENOENT')throw error;}
const sourceHead=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
await writeFile(`${out}/MANIFESTO_DEMO.json`,JSON.stringify({version:publication.version,sourceHead,base:'653c02a92fbdcc8c8941d4db745c76667ca144b5',mode:'private-offline-demo',mainBytes:Buffer.byteLength(html),mainSha256:createHash('sha256').update(html).digest('hex'),moduleCount:Object.keys(modules).length,embeddedResourceCount:Object.keys(resources).length,channelsActivated:false,publicationApproved:false,intendedDomain:intended,restrictions:'Private controlled presentation. No original source assets, backend, service worker, automatic messages, publication or native share. Approved external destinations require an explicit visitor click.'},null,2));
console.log(JSON.stringify({out,mainBytes:Buffer.byteLength(html),modules:Object.keys(modules).length,resources:Object.keys(resources).length}));
