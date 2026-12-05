# V0.2.3 — Brand Signature & Social Experience

Evolução incremental sobre `6053f2129795672c953a179b4a9f7c27a6de99e1`, mesma branch `feat/v02-european-signature`, PR #2 draft. Rollback V0.2.2 `ea3dea7dabff1664d61bcbee7451bb3d3446cbf4` preservado. GO para homologação local; NO-GO para publicação, divulgação da identidade ou compartilhamento comercial.

## Integração dos cinco ativos

Inventário independente: `config/branding-social.json` e `branding-social-inventory.csv`. O inventário dos 30 originais fotográficos não foi alterado. Total dos novos originais: 2.195.582 bytes; total dos 35: 6.517.672 bytes. Hashes SHA-256 completos, assinaturas binárias, modo de cor, dimensões e transparência foram aferidos e registrados. Os cinco originais foram inspecionados visualmente; o transparente também foi conferido sobre Carbon e o ICO foi decodificado.

| Ativo | Formato / dimensões reais | Bytes | Tratamento e uso |
|---|---|---:|---|
| `rodrigo-zani-logo.png` | PNG RGB, 1254×1254 | 1.728.197 | Original de referência, não carregado no layout |
| `rodrigo-zani-logo-transparent.png` | PNG RGBA, 1146×580 | 48.010 | Alfa 0–255, 467.506 pixels totalmente transparentes e 14.422 parcialmente transparentes. Fonte das variantes do cabeçalho/rodapé |
| `rodrigo-zani-favicon.png` | PNG RGB, 512×512 | 167.304 | Fonte do ícone PNG local de 64×64; sem canal alfa no original |
| `rodrigo-zani-favicon.ico` | ICO RGB, maior quadro 256×256 | 75.399 | Seis quadros: 16, 32, 48, 64, 128 e 256 px. Variante local otimizada com 16, 32 e 48 px |
| `rodrigo-zani-og-cover.jpg` | JPEG RGB, 1200×630 | 176.672 | Capa candidata preservada integralmente, usada somente na simulação local |

Variantes separadas, sem escrita nos originais: logo WebP lossless/alpha em 208×105 (10.516 bytes), 416×211 (21.586) e 624×316 (33.856); favicon PNG 64×64 (4.685) e ICO (5.276). O cabeçalho não carrega o PNG de 1,73 MB nem o transparente original. `srcset`, `sizes`, dimensões explícitas e quadros proporcionais reservam o layout; o rodapé reutiliza os mesmos recursos, com lazy loading. Falha no logo recupera o nome em texto, mantendo o quadro reservado.

A assinatura RZ substitui o quadrado genérico, no cabeçalho e no rodapé da prévia. Cabeçalho ajustado a 120 px no desktop e 104 px no mobile para acomodar a proporção do ativo. Legibilidade conferida em Carbon, sem alterar cor, proporção ou desenho. A assinatura comercial OLEGARIO TECH continua abaixo, separada e com seu funil desativado. A composição do Hero permanece V0.2.2; apenas a expressão “mais longe” retorna ao Signature Yellow #FFCC00.

Enquanto a identidade estiver pendente, o build público mostra o nome em texto, sem quadrado genérico, sem os novos logos e com o favicon neutro anterior. A presença do candidato no Git não equivale a autorização de divulgação.

## Open Graph estático e governança

`src/social.js` prepara os 13 campos solicitados: nove Open Graph e quatro Twitter. Título, descrição, tipo, locale, card e alt ficam centralizados no inventário; endereço em `publication.publicUrl`, atualmente nulo, com aprovação explícita `publicUrlApproved:false`. Não foi definido domínio definitivo.

O renderizador só emite metadados quando há, simultaneamente: homologação/divulgação da identidade com evidência; capa liberada com evidência; metadados aprovados; endereço HTTPS válido e aprovado. Rejeita HTTP, URLs com credenciais, query ou fragmento e valida o contrato JPEG/1200×630. As URLs da página e da imagem são absolutas HTTPS, preservando o subdiretório. Conteúdo é escapado no HTML.

**No estado entregue, os metadados OG/Twitter estão ausentes tanto do HTML público quanto da página principal de revisão.** Não há tags vazias, URL inventada de produção ou link externo para contornar os bloqueios. O template é renderizado pelo build em HTML estático, sem dependência de JavaScript no cliente.

Para comprovar o contrato completo, o build local gera `social-metadata-fixture.html` com `https://example.invalid/ot-sales-pro-rodrigo-zani/`, endereço reservado de teste, identificado na página como não definitivo. Aprovações sintéticas “TEST ONLY” são aplicadas apenas a uma cópia em memória. Esse fixture e sua capa não integram o build público. Os 13 valores foram conferidos no DOM; a presença dos metadados também foi verificada com JavaScript desativado.

`social-preview.html` apresenta três cards ilustrativos — WhatsApp, Facebook e LinkedIn — com a capa, título e descrição candidatos. São simulações conceituais locais, sem reproduzir as interfaces reais, sem botões, links de envio, formulário, scripts ou requisições às plataformas. Não se declara funcionamento efetivo em nenhuma delas; isso depende de autorização e homologação em produção.

A capa utiliza composição produzida com auxílio de IA, registrada como não documental no inventário e no alt. O utilitário ilustrado não foi homologado como um modelo brasileiro específico: não é usado no catálogo, como foto oficial Renault ou como prova de entrega. A aparência e a mensagem da capa precisam de homologação do Rodrigo antes da divulgação.

## Build e componentes

- `config/public-files.json`: lista explícita dos 19 arquivos centrais. O build público atual tem exatamente esses arquivos mais HTML, robots.txt e .nojekyll; sem diretório de fotografias ou branding/social.
- `scripts/branding.mjs` e `prepare-branding.py`: verificação dos cinco hashes, derivação e seleção explícita de recursos por permissão. Sem cópia indiscriminada de diretórios.
- `src/data/branding.js` e `src/components/branding.js`: estado somente do build e assinatura reutilizada no cabeçalho/rodapé; candidatos e aprovações não são enviados como configuração de cliente.
- `src/social.js`: contrato de metadados estáticos e validação de URL. `scripts/social-preview.mjs`: fixture e cards somente locais.
- `assets/js/media.js`: recuperação textual do logo pela infraestrutura de erro já existente; fluxo fotográfico preservado.
- `serve.mjs`: MIME de PNG, JPEG e ICO; servidor permanece exclusivamente em `127.0.0.1` e no subdiretório previsto.

O build público mantém os bloqueios de todos os candidatos. Capa, logo, ícones e variantes ficam condicionados à homologação da identidade e às aprovações de cada ativo; a capa requer ainda aprovação dos metadados e do endereço definitivo. A saída `.local-review/site` e todos os derivados permanecem ignorados pelo Git, para homologação controlada.

## Validação efetiva

**133 verificações aprovadas**, novas ou afetadas pela integração. As 342 da V0.2.2 permanecem arquivadas como referência; não foram repetidas integralmente. Cobertura relevante: hashes dos 35 originais, inventários separados, assinaturas de formato, alfa, contrato da capa e ICO, gates/URLs/escape, payload público por allowlist, bloqueio HTTP dos cinco candidatos e das páginas de teste no servidor público, header/rodapé, favicons, menu, teclado/Escape, ausência de JS, metadados, Garage/ficha dinâmica e dois canais independentes bloqueados.

320, 390, 768, 1024 e 1440 px: zero overflow indevido e zero violações axe. Zero erros JavaScript, HTTP inesperados ou tentativas externas na navegação normal. Um 404 deliberado de logo foi exercitado somente depois dessa verificação, para provar a recuperação textual; não representa falha no fluxo normal. Nenhuma chamada, mensagem, publicação ou aplicativo externo foi iniciado. Os dois formatos de favicon retornaram HTTP 200, MIME correto e caminhos relativos resolvidos no subdiretório.

| Métrica | Meta | V0.2.2 arquivada | V0.2.3 com marca e fotografias |
|---|---:|---:|---:|
| Lighthouse Performance | ≥95 | 98 | 98 |
| Accessibility | 100 | 100 | 100 |
| Best Practices | 100 | 100 | 100 |
| LCP | ≤2,5 s | 2,41 s | 2,40 s |
| CLS | ≤0,1 | 0 | 0 |
| TBT | Informativa | 0 ms | 0 ms |

Lighthouse 13.6.0 / Chromium 158 Linux, uma rodada em 05/12/2026 às 15h36 (São Paulo), com fotos e marca carregadas, mobile 412×823/DPR 1,75, CPU 4×, RTT 150 ms, throughput 1.638,4 Kbps, storage/cache reiniciados. Sem teste concorrente ou mudança de servidor para favorecer a nota. Medição local de laboratório, sem garantia de resultado em produção; diferença de LCP para V0.2.2 é pequena e não constitui experimento controlado. Resumo em `lighthouse-summary.json`; relatório completo com miniaturas fora do Git.

O Edge conectado retornou `ERR_CONNECTION_REFUSED` ao acessar o loopback do ambiente; execução/capturas com Chromium local conforme o escopo automatizado. Sem validação em dispositivo físico, Safari/iOS ou plataformas de compartilhamento em produção.

## Evidências e reprodução

Capturas reais desktop 1440×1000 e mobile 390×844: viewport/página completa, cabeçalho, rodapé e simulação social. O comparativo do cabeçalho usa recortes das capturas reais V0.2.2 já existentes. Foi conferido que entre o rollback `ea3dea7…` e a base `6053f21…` só foram acrescentados ativos, sem mudança na página/estilos; a captura anterior representa o mesmo cabeçalho. Os recortes preservam os pixels renderizados, sem mockup. Evidências com imagens são entregues de forma privada e não entram no repositório.

```sh
npm run build:review
npm run build
npm run test:branding
npm run measure:photography
```

Para inspecionar: `npm run review`, somente em loopback; página principal em `/ot-sales-pro-rodrigo-zani/`, simulação em `social-preview.html` e fixture em `social-metadata-fixture.html` sob esse prefixo. Essas páginas extras não existem no build público.

## Parecer

**GO para revisão técnica e homologação visual local. NO-GO para publicação, divulgação da identidade e compartilhamento comercial.** Pendem homologação pelo Rodrigo, autorizações dos novos ativos, capa/mensagem, metadados e endereço definitivo; permanecem todas as pendências fotográficas anteriores, inclusive pessoas e placa da entrega 02. Os 30 originais, cinco slots bloqueados, ficha dinâmica, funis, canais, noindex/nofollow e ausência de rastreadores foram preservados.

Os 35 originais já estavam no repositório público na base recebida. Excluir do build não torna o fonte/histórico privado. Nenhum original foi regravado ou histórico reescrito. Mesma PR draft; sem merge, Pages, publicação, domínio, novo benchmarking ou V0.3.
