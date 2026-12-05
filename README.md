# OT SALES PRO - Signature Fleet

**V0.2.6 - Complete Customer Experience - Rodrigo Zani.** Evolução incremental da identidade/arquitetura aprovada, sem V0.3.

Prévia: https://olegariotech-site.github.io/ot-sales-pro-rodrigo-zani/

Rollback fonte: `653c02a92fbdcc8c8941d4db745c76667ca144b5`. Rollback publicado: `8bb564d0f7d2f9c81f20795f8728aecc406c6484`. Preservar ambos como ancestrais, sem reescrever histórico.

## Experiência do cliente

RZ Performance, favicons e os dois retratos autorizados pela direção, com consentimento do Rodrigo. Imagens originais preservadas; retratos com auxílio de IA registrados no inventário como não documentais. Links LinkedIn/Instagram/Facebook funcionais em nova aba, com rel=noopener/noreferrer e rótulos acessíveis. Navegação de perfil tem aprovação própria e não exige ativação comercial. Threads continua pendente e não é publicado.

WhatsApp contextual por ação do visitante: primeiro revisar o resumo, depois abrir o link externo. O envio final é uma ação do usuário no WhatsApp. Número autorizado incluído no vCard. Nenhuma transmissão automática, rastreador, SDK, embed ou backend. Funil OT mantém configuração e mensagem independentes, sem liberar seu canal pendente.

Estados administrativos saíram da apresentação do cliente; ficam em configurações/inventários e relação privada. Não renderizar quatro cartões vazios de entregas. Fotos liberadas entram por lista validada; indisponíveis usam aviso breve. Cinco vistas por correspondência insuficiente continuam reservadas. Diagnóstico, filtros, sete modelos e ficha técnica dinâmica preservados, sem especificações inventadas.

## Autorizações e limites

- Autorizados: quatro arquivos RZ e dois retratos, segundo declarações da direção no chat de05/12/2026; quatro canais do Rodrigo por navegação/contato manual.
- Renault:24 originais de fonte oficial declarada. A direção relatou prática de mercado e experiência de8,5 anos; isso foi registrado sem equivaler a licença da montadora. Os termos públicos remetidos pelo banco de materiais exigem acordo prévio. Nenhuma licença específica para este site pessoal foi demonstrada; manter esses arquivos somente na revisão local.
- Entregas: consentimento do Rodrigo confirmado; direitos fotográficos e consentimentos das outras pessoas permanecem pendentes. A placa02 foi protegida em cópia privada derivada, sem mudar o original ou os demais elementos da cena.
- Capa: criação OT com IA declarada; OG/Twitter públicos continuam condicionados à liberação dos elementos restantes. Contrato estático preparado para HTTPS absoluto da prévia, sem fingir homologação em redes.

`config/photography.json` controla direitos e mapeamento; `config/branding-social.json`, branding/capa; `assets/js/data/contacts.js`, divulgação, navegação e contato. O build deriva somente arquivos autorizados, sem mecanismo por URL/storage para desbloquear fotos. Domínio definitivo fica apenas na configuração privada. URL da prévia é separada e aprovada; QR definitivo pendente.

Fontes consultadas para o escopo Renault: https://contato.renault.com.br/concessionarias/material-produtos ; https://www.renault.com.br/politica-de-privacidade/informacoes-legais.html ; https://media.renault.com/legal-information/?lang=eng . Não confundir orientação visual de rede com concessão comprovada de direitos ao consultor/agência neste site.

## Executar e testar

Node22.19+ (ambienteNode24), Python3/Pillow somente para variantes. Manrope local/OFL, HTML/CSS/ESM, sem dependências novas de runtime.

```sh
npm ci
npm run build:review
npm run build
npm test
npm run package:demo
npm start
```

Abra http://127.0.0.1:4173/ot-sales-pro-rodrigo-zani/ . A revisão completa exige a configuração ignorada `.local-review/connect-candidates.json`. O pacote offline fica em `.local-review/demo-v026/`; extrair e abrir ABRIR_DEMO.html no Edge/Chrome atualizado, sem instalar ferramentas, servidor ou internet. O pacote completo é privado. Fotografias/diagnóstico funcionam offline; os links profissionais já autorizados também funcionam por clique quando há internet, com a mesma revisão manual de mensagem. Nenhum destino externo abre automaticamente. Confirme seu funcionamento no notebook antes da reunião.

A cópia privada da entrega02 fica em `.local-review/privacy/`, fora do Git. O original é incorporado intacto numa composição SVG com uma máscara opaca sobre a placa; uma cópia rasterizada usa o mesmo enquadramento/tamanho. Comparação com a referência renderizada confirma alteração apenas na área da máscara. A tentativa generativa foi rejeitada por alterar outros detalhes. Apenas a cópia achatada deve acompanhar a revisão; não publicar o SVG que incorpora o original.

Os testes cancelam cliques de saída depois de verificar a política, antes da navegação nativa. Não iniciar perfis externos, apps ou mensagens reais. `test:legacy:v02` e arquivos de versões anteriores ficam preservados para os respectivos commits; suas asserções antigas de bloqueio não representam as autorizações novas.

## Performance e publicação

CSS centralizado continua na origem; o build reúne tema e estilos em uma resposta e antecipa os14 módulos ESM usados imediatamente pela interface. Variantes responsivas, dimensões, lazy loading, prioridades e movimento reduzido preservados. Não simplificar as fotografias para obter nota.

Investigação da nota93 V0.2.5: no trajeto de teste houve4,6s até concluir o documento contra188ms no servidor, e SI7,57s. Medição independente PSI Mobile da mesma publicação:100/100/100, LCP/SI0,9s, CLS0. São ambientes diferentes; a medição final V0.2.6 deve ser reportada separadamente. Não tratar o número antigo como resultado da nova versão.

Publicar somente o tree do build validado em gh-pages, nunca o repositório ou a revisão local. A lista explícita central em `config/public-files.json` e os arquivos individuais aprovados formam o pacote. Comparar todos os recursos servidos por SHA-256 após o deploy. Nenhum workflow novo, serviço pago, domínio ou DNS.

Manter noindex,nofollow, que não limita acesso. As35 fontes já expostas no Git/histórico público continuam pendentes de regularização; excluí-las do Pages não torna o histórico privado. Originais e evidências anteriores intactos. Relatórios/capturas novos ficam fora do Git em `../v026-evidence/`.
