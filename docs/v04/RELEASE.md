# OT Sales Pro V0.4

- Endereço oficial: https://rodrigozani.com.br/
- Base fonte: `e64586016700d6566c79605cbe0f6425eb84d73f`.
- Base em `gh-pages` e referência de rollback: `45429ed3f2c575ae9e109061ccf7e44fe59dc355`.
- Status: autorização de merge e publicação recebida da direção OT. Ajuste pontual do canal de privacidade em revisão; executar o build e os testes pertinentes antes da integração. As responsabilidades comerciais e as ressalvas de direitos de terceiros permanecem documentadas. Não ativar indexação ou medição.

O HTML servido no domínio oficial correspondia byte a byte ao `index.html` da base auditada em `gh-pages` (SHA-256 `ff91f51fb0093f9fc211b05a505afb948d6797e38b3bb50e46c7c3137cbe2b94`). Uma URL inexistente retornava HTTP 404 no ambiente publicado. A nova página de erro deve ser conferida novamente na hospedagem depois de eventual autorização e publicação.

## Revisão com Rodrigo e OT

- Direção OT autorizou a publicação, designou Rodrigo Zani como contato responsável pelas solicitações de privacidade do site e forneceu `rodrigo.zani77@gmail.com` para esse fim. WhatsApp reservado ao atendimento comercial. A definição das responsabilidades de cada organização no tratamento comercial permanece a confirmar; não atribuir automaticamente a Renault, ao Grupo Sinal ou à OT.
- Validar finalidades, bases legais, retenção, compartilhamentos e responsabilidades da hospedagem, do atendimento por WhatsApp e de quem administra os contatos. Confirmar as informações de transferência internacional e tratamento de solicitações quando aplicáveis. Completar as minutas antes do release.
- Confirmar o texto comercial e a atribuição de responsabilidades entre Rodrigo e as empresas que participam da oferta. A página estática apresenta o catálogo e encaminha a conversa ao atendimento.
- Direção OT confirmou a autorização da Sinal e da Renault para divulgação de imagens dos produtos pelo Rodrigo. Preservar arquivos e autorizações existentes, sem ampliar direitos: a confirmação não abrange automaticamente retratos de terceiros, fotos de clientes, logotipo ou capa social. Os manifestos mantêm as restrições e ressalvas correspondentes.

Referências: [LGPD, arts. 8, 9 e 18](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm), [guia de cookies da ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/anonimizado___guia_de_cookies.pdf) e [registros técnicos do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection).

## Build e operação

Preparar as dependências existentes, executar `npm run build`, `npm run build:review` e `npm test`. O build público está em `site/`; a revisão local está em `.local-review/site/`. Os testes podem usar `RZ_V04_EVIDENCE` para apontar a saída das capturas e do manifesto.

O layout institucional e as rotas ficam em `src/components/institutional.js`, com metadados em `src/components/page-head.js`. O build carrega a URL e o estado de indexação de `assets/js/data/publication.js`, prepara `CNAME`, `.nojekyll`, `robots.txt` e `sitemap.xml` e inclui os assets de uma lista explícita. Para reaproveitar a estrutura em outro cliente, configurar domínio, perfil, canais aprovados, identidade e textos revisados antes de gerar o build. O módulo de preferências mantém as categorias opcionais desativadas; as duas marcações de sessão da assinatura são independentes. A proposta de medição futura está em [GOOGLE.md](GOOGLE.md).

Após aprovação de publicação, usar o artefato `site/` na rotina existente de `gh-pages`, preservando CNAME e HTTPS. Guardar a referência anterior e, se for necessário voltar, restaurar a árvore estática do commit de rollback pela mesma branch, em um novo commit após autorização. Conferir a página inicial, as quatro rotas institucionais e um caminho inexistente, incluindo HTTP 404, hashes e `noindex`.

## Resultado da validação local

| Verificação | Resultado |
| --- | --- |
| Regressão comercial | 269 verificações aprovadas. Smart Fleet, catálogo e fichas, contatos, redes sociais, compartilhamento e vCard exercitados sem abrir serviços externos |
| Abertura e assinatura | 132 verificações aprovadas. Abertura automática, contadores, movimento reduzido e posição do WhatsApp e dos links do rodapé |
| V0.4 institucional | 64 verificações aprovadas. Navegação sem JS e sem overflow a 320, 390, 768 e 1440 px, 404 HTTP para caminhos inexistentes, consentimento, SEO e CSP |
| Acessibilidade | Nenhuma violação detectada pelo axe nas cinco páginas novas, no recorte WCAG 2.1 AA. A regressão comercial também exercitou axe em nove larguras |
| Integridade | 74 arquivos do build servidos byte a byte; manifesto SHA-256 gerado. Os 42 arquivos visuais presentes em produção permaneceram idênticos |
| Rede | Zero tentativas externas, erros JavaScript ou pop-ups nos percursos de regressão. Nenhuma coleta configurada |
| Lighthouse Mobile local | 96 desempenho, 100 acessibilidade, 100 boas práticas. LCP 2,78 s, CLS 0. Referência local da produção auditada: LCP 2,74 s e CLS 0, em uma medição por versão |

A medição é de laboratório em Chromium. O novo 404 foi exercitado no servidor local e depende de confirmação na hospedagem após publicação autorizada.

## Ajuste do canal de privacidade

A alteração posterior à validação local original substitui exclusivamente o CTA de privacidade por um endereço de e-mail informado pela direção OT. Os 465 resultados acima correspondem à versão anterior à correção; os novos controles devem ser executados no HEAD atualizado antes da publicação.
