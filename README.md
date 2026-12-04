# OT SALES PRO · Signature Fleet

V0.1 Genesis · Rodrigo Zani · case comercial 001.

Experiência estática de autoridade profissional, qualificação de frotas e atendimento contextualizado. **Demonstração com informações em confirmação**, sem coleta automática, backend ou dependências no navegador. Sem merge, ativação de Pages ou publicação nesta entrega.

## Desenvolvimento

Node 22.19+; medido com Node 24.22.3. A página publicada usa apenas HTML, CSS, JavaScript e fonte local.

```sh
npm ci
npm run build
npm start
```

Abra `http://localhost:4173/ot-sales-pro-rodrigo-zani/`. O servidor local exige o subdiretório previsto para exercitar compatibilidade com Pages. Não abrir por `file://`.

```sh
npm test
npm run measure
```

Os testes iniciam seu próprio servidor, bloqueiam requisições externas e substituem o compartilhamento nativo por uma simulação. Nenhum teste envia mensagens, inicia chamadas ou abre aplicativos. Playwright usa Chromium instalado ou empacotado; `CHROME_PATH` permite indicar outro executável. São dependências somente de desenvolvimento.

## Arquitetura e inventário

| Camada | Arquivo | Responsabilidade |
|---|---|---|
| Perfil, contatos, tema, publicação e opções | `assets/js/config.js` | Dados centralizados; aprovações independentes; endereço permanente ainda nulo |
| Catálogo | `assets/js/catalog.js` | Sete famílias, categorias, textos editoriais e fontes oficiais |
| Motor de qualificação | `assets/js/fleet.js` | Validação das quatro escolhas e geração determinística do resumo |
| Compartilhamento e contato | `assets/js/share.js` | vCard, cópia com alternativa manual, URL HTTPS e codificação do WhatsApp |
| Componentes | `src/components/` | Hero Signature, autoridade, Smart Fleet, Smart Garage, soluções, processo, Smart Share, atendimento e assinatura OT |
| Interações | `assets/js/app.js` | Estado volátil, filtros, seleção, navegação das etapas e diálogos nativos |
| Identidade | `assets/css/` | Tokens gerados do tema, fonte local, estados, responsividade e movimento reduzido |
| Build | `scripts/build.mjs` | Pré-renderiza `index.html` e monta `site/` somente com ativos públicos |
| Validação | `tests/` e `scripts/measure.mjs` | Aceitação, axe e Lighthouse Mobile |

Não há framework nem biblioteca enviada ao visitante. Os componentes geram HTML semântico no build; identidade e catálogo continuam legíveis sem JavaScript. As seleções vivem apenas na memória e se perdem ao recarregar. Nenhum nome, telefone, documento ou identificação do visitante é solicitado.

O Smart Fleet tem quatro etapas, voltar, revisão, reinício e resumo copiável. As sete soluções preenchem a necessidade correspondente. Smart Garage tem quatro filtros, seleção acessível, fonte oficial e mensagem por produto. O CTA abre um diálogo local de revisão; não transmite dados. Abertura de WhatsApp depende simultaneamente de confirmação do perfil e aprovação do contato; o funil OT tem aprovação separada.

## Replicação

1. Confirmar autorização dos dados e fotos do novo profissional. Alterar `profile`, `theme`, soluções e etapas em `config.js`; substituir catálogo no módulo independente.
2. Revisar copy editorial e textos de demonstração. Configuração não substitui a revisão de conteúdo. Trocar nome do arquivo vCard se aplicável.
3. Adicionar retrato e fotos autorizados nos componentes. Gerar WebP em tamanhos adequados, `srcset`, `sizes`, `width`/`height`; preservar enquadramento e dimensão reservada. A V0.1 usa exclusivamente placeholders tipográficos identificados.
4. Confirmar contato e vínculo antes de mudar `profile.confirmed` e `profile.contact.approved`. A integração OT só pode ser liberada com aprovação do profissional em `ot.approved`.
5. Manter `publication.publicUrl: null` até aprovação do endereço permanente. Compartilhamento usa apenas texto e o cartão não inclui URL nem telefone pendente. Não há gerador de QR nesta entrega; preparar a geração somente após homologação do endereço.
6. Executar build e validação novamente após qualquer mídia, alteração de dados ou liberação de canal. Não enviar `node_modules`, fontes de engenharia ou evidências como artefatos do site: publicar futuramente somente `site/`, após autorização independente.

## Privacidade e publicação

`noindex, nofollow` permanece em todas as versões geradas. Não restringe acesso ao repositório ou à página. `robots.txt` permite leitura para que o robô encontre a diretiva no HTML; não há sitemap, canonical ou URL pública inventada.

CSP com scripts e estilos locais, `connect-src 'none'`, `form-action 'none'`, sem inline scripts, analytics, GTM, pixels, armazenamento persistente, fetch, APIs, serviços pagos ou backend. Links da Renault são saídas explícitas para fontes oficiais. Copiar/baixar/compartilhar requer clique. O servidor de hospedagem pode manter logs técnicos.

O endereço previsto é `https://olegariotech-site.github.io/ot-sales-pro-rodrigo-zani/`; ele não é tratado como endereço homologado. Não foi incluído workflow de publicação. `site/` é gerado e ignorado no Git. O README original foi substituído na branch; a base inicial e a main ficam preservadas.

Veja [validação, referências e pendências](docs/VALIDATION.md), [captura desktop](docs/evidence/desktop-1440.png) e [captura mobile](docs/evidence/mobile-390.png).
