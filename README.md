# OT SALES PRO · European Signature

**V0.2.2 · Signature Fleet · Rodrigo Zani · Case 001.** Experiência estática de autoridade profissional, atividades empresariais e diagnóstico comercial contextualizado. Seu nome. Sua marca. Sua performance.

Evolução incremental sobre a [V0.2.1, preservada para rollback](https://github.com/olegariotech-site/ot-sales-pro-rodrigo-zani/tree/643d00fcadb2d8c7562ffead343a879b2ddfabd6). Mesma branch `feat/v02-european-signature` e PR #2 draft, direcionada à branch V0.1. Sem merge, Pages ou publicação.

## Executar

Node 22.19+; ambiente validado com Node 24.22.3. HTML, CSS, módulos JavaScript e Manrope local/OFL, sem dependências de runtime, backend ou serviços pagos.

```sh
npm ci
npm run build
npm start
```

Abra `http://127.0.0.1:4173/ot-sales-pro-rodrigo-zani/`. O build padrão `site/` **exclui os 30 candidatos fotográficos e seus derivados**, manifestos e evidências. Só poderá ser publicado após autorização independente. Nenhum workflow de deploy foi adicionado.

## Homologação fotográfica local

Python 3 e Pillow, presentes no ambiente validado, são usados somente para gerar variantes separadas, sem modificar originais.

```sh
npm run build:review
npm run review
```

`.local-review/site` é ignorado pelo Git e servido exclusivamente em `127.0.0.1`. Não publicar essa saída, capturas ou Lighthouse completo. Não existe parâmetro de URL ou interface que ative fotos no build público. O inventário `config/photography.json` continua sem autorizações comerciais; a entrega 02 tem bloqueio adicional pela placa de terceiro.

## Validar

Construa as duas saídas antes dos testes:

```sh
npm run test:design
npm run test:photography
npm test
npm run measure:photography
```

73 verificações novas, 159 fotográficas e 110 regressões passaram. Cinco larguras obrigatórias, teclado, movimento reduzido, fallback 404, dois funis bloqueados e ficha técnica sincronizada com os sete modelos/filtros. Lighthouse Mobile com fotos: 98/100/100, LCP 2,41 s, CLS 0, TBT 0 ms. Resultados laboratoriais locais; sem teste físico ou produção. O Edge conectado não alcançou o loopback; validação realizada em Chromium local.

Relatórios de execução passam a usar diretórios por versão. Originais e evidências históricas não foram alterados. Capturas com fotografias ficam fora do repositório, para revisão controlada. `CHROME_PATH` permite indicar um Chromium instalado; há alternativa empacotada para Linux.

## Referências da implementação

- [Design, correção técnica e validação V0.2.2](docs/v022/REVIEW.md)
- [Sequência real de atualização da ficha e checks de design](docs/v022/design-acceptance.json)
- [Verificações fotográficas](docs/v022/photography-acceptance.json)
- [Regressões](docs/v022/regression-summary.json)
- [Lighthouse com fotos](docs/v022/lighthouse-summary.json)
- [Inventário aferido dos 30 originais](docs/v021/photography-inventory.csv)
- [Arquitetura comercial preservada](docs/v02/ARCHITECTURE.md)
- [Validação V0.2.1](docs/v021/REVIEW.md)

## Governança

Mantidos `noindex,nofollow`, CSP, ausência de trackers, coleta automática, storage persistente e APIs externas. O diagnóstico funciona em memória. Testes bloqueiam origens externas e simulam compartilhamento/clipboard, sem chamadas, mensagens ou apps reais. Fonte de mídia, perfil, catálogo, perguntas, missões, canais, compartilhamento e publicação continuam separados.

Número comercial confirmado não equivale a permissão para divulgar ou ativar o canal. Automotivo e OT continuam independentes, com valores nulos e gates fechados. QR definitivo e endereço continuam pendentes. Retrato com auxílio de IA registrado internamente, aparência preservada, sem uso como registro documental. Sem qualificações ou dados comerciais inventados.

Os 30 originais já estavam no repositório público. A exclusão do build não torna o fonte ou histórico privado. Esta missão preserva os arquivos e não reescreve o Git.

**GO para revisão local; NO-GO para publicação.** Aguardar homologação independente, direitos das fotos, consentimentos, saneamento aprovado da placa, correspondências pendentes, perfil, módulo OT, endereço e ativação dos canais.
