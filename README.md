# OT SALES PRO · Signature Fleet

**V0.2.5 · Rodrigo Zani · Case 001 · European Signature.** Evolução incremental da V0.2.4, sem reconstrução do design ou V0.3.

Prévia demonstrativa autorizada pela direção OT: https://olegariotech-site.github.io/ot-sales-pro-rodrigo-zani/

Referência de rollback: `0ee905a082879f6174bb8b2e51de2ed5728afd09`. Genesis (PR #1) integra a main antes da European Signature (PR #2), sem squash ou rebase. Publicação exclusivamente do build público em `gh-pages`; fonte, originais e histórico ficam preservados.

## Escopo da prévia pública

A URL demonstrativa tem configuração própria em `assets/js/data/publication.js`, separada de `publicUrl`, ainda nula/não aprovada. Smart Share copia o link da prévia; vCard demonstrativo pode incluir esse endereço, sem telefone pendente. Compartilhamento nativo e QR definitivo continuam bloqueados. O domínio pretendido permanece somente na configuração privada, sem registro ou DNS.

**Quatro originais de logotipos/favicons RZ foram confirmados como criação própria OT com auxílio de IA e autorizados pela direção exclusivamente para a prévia pública.** Marca responsiva e favicons são publicados em derivados otimizados, com proporções preservadas. Os outros 31 ativos (fotografias, retratos e capa social) permanecem na apresentação local controlada, sem divulgação pública comprovada. A identidade continua sujeita à homologação definitiva do Rodrigo. Não usar o build de revisão em hospedagem pública. O contrato de 13 campos OG/Twitter está preparado para HTTPS absoluto e a URL demonstrativa, mas não emite metadados enquanto capa/identidade/divulgação estiverem pendentes.

WhatsApp, LinkedIn, Instagram e Facebook continuam sem ativação real; Threads é candidato não confirmado e não aparece no build público. Os endereços individuais ficam somente no arquivo privado ignorado `.local-review/connect-candidates.json`. Quatro estados independentes: identificação, homologação, divulgação e ativação. Funil OT com mensagem e configuração próprias; nenhum envio automático, SDK social ou rastreador.

## Executar e gerar o build

Node 22.19+ (validado com Node24), HTML/CSS/ESM, Manrope local/OFL e nenhuma dependência de runtime/backend/serviço pago.

```sh
npm ci
npm run build
npm start
```

Abra `http://127.0.0.1:4173/ot-sales-pro-rodrigo-zani/`. `config/public-files.json` lista os 19 recursos centrais explicitamente; o build acrescenta HTML, robots, `.nojekyll` e somente os cinco derivados de branding individualmente autorizados. Não copiar `assets/images/` ou o repositório inteiro para Pages. Nenhum workflow de deploy automático foi adicionado.

## Apresentação privada e controlada

Python3/Pillow geram variantes separadas, sem modificar os originais. Restaure `CONFIGURACAO_LOCAL.json` do pacote privado em `.local-review/connect-candidates.json` para reconstrução autorizada. O template público `config/connect-candidates.example.json` contém URLs nulas.

```sh
npm run build:review
npm run package:demo
npm run review
```

O servidor de revisão é exclusivamente loopback. O pacote autocontido fica em `.local-review/demo-v025/`: extraia o ZIP privado entregue e abra `ABRIR_DEMO.html` no Chrome/Edge atualizado. Não exige internet, ferramentas, extensões ou servidor no notebook. Inclui capa conceitual, roteiro, checklist e autorizações pendentes. Conferir fisicamente no notebook antes da reunião; não hospedar nem divulgar os arquivos.

O Hero agora declara a largura realmente renderizada e oferece uma variante 768px, na mesma qualidade WebP. Somente ele recebe prioridade alta; retrato continua eager. Mantidas composição, variantes responsivas, fallback, dimensões e lazy loading. As cinco vistas bloqueadas por correspondência continuam reservadas, incluindo os três ângulos Pro e interiores Vitré/Minibus. A entrega 02 tem bloqueio adicional pela placa de terceiro.

## Validar

```sh
npm test
npm run test:release
npm run measure:release -- --review
```

A V0.2.5 aprovou 110 regressões e 163 verificações locais da release, incluindo 35 hashes, lista explícita, ausência de endereços pendentes, estados dos canais, 21 vistas/ficha dinâmica e cinco larguras com zero violações axe/overflow. Uma asserção inicial de nome de arquivo foi corrigida para conferir a associação pelo inventário: a foto Hero é o exterior do Furgão homologado tecnicamente na base; o nome do arquivo não prova o modelo.

Fotografia local: Lighthouse97/100/100, LCP2.479,739ms, CLS0, TBT0ms. Uma rodada em Chromium158/Linux, sem teste físico; a pequena diferença em relação a 2.487,32ms anterior não demonstra ganho sustentado. Essa medição não descreve o build público sem fotos.

Após publicar, validar a URL aprovada com:

```sh
npm run test:release -- --url=https://olegariotech-site.github.io/ot-sales-pro-rodrigo-zani/
npm run measure:release -- --url=https://olegariotech-site.github.io/ot-sales-pro-rodrigo-zani/
```

Resultados, Lighthouse completo e capturas V0.2.5 ficam em `../v025-evidence/`, fora do Git. A extensão do navegador não alcançou o loopback (`net::ERR_CONNECTION_REFUSED`); a validação automatizada utiliza Chromium local. Não iniciar mensagens ou apps reais nos testes.

## Governança e evidências preservadas

`noindex,nofollow` não controla acesso. CSP sem conexões/formulários, diagnóstico apenas em memória e ausência de trackers/storage persistente. Nenhum original, evidência anterior ou inventário foi alterado. Os 35 originais já existentes no repositório/histórico público continuam como **pendência de regularização de exposição**; excluí-los do Pages não torna esse histórico privado.

- [V0.2.4: 173 verificações, arquitetura e autorizações](docs/v024/REVIEW.md)
- [V0.2.3: 133 verificações e inventário independente de branding/social](docs/v023/REVIEW.md)
- [V0.2.2: design, ficha dinâmica e evidências](docs/v022/REVIEW.md)
- [Inventário dos 30 originais fotográficos](docs/v021/photography-inventory.csv)
- [Inventário dos cinco originais branding/social](docs/v023/branding-social-inventory.csv)
- [Arquitetura comercial V0.2](docs/v02/ARCHITECTURE.md)

GO para prévia pública segura e apresentação local controlada. Divulgação integral das imagens e ativação comercial continuam dependentes de direitos, consentimentos e aprovação específica do Rodrigo. Não registrar domínio, alterar DNS, contratar serviços ou iniciar V0.3.
