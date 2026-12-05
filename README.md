# OT SALES PRO · European Signature

**V0.2 · Rodrigo Zani · case comercial 001.** Plataforma estática de autoridade profissional, descoberta de atividades empresariais e diagnóstico comercial contextualizado. Seu nome. Sua marca. Sua performance.

Evolução incremental da [V0.1 auditada](https://github.com/olegariotech-site/ot-sales-pro-rodrigo-zani/tree/df10d75537c3c3fc718eed6885bbc4b28f4e3b87). A branch V0.1 e sua PR #1 permanecem intactas; as evidências anteriores continuam em `docs/evidence/`. A PR V0.2 é direcionada à branch V0.1, sem merge ou ativação de Pages.

## Executar

Node 22.19+; medido com Node 24.22.3. A experiência pública usa apenas HTML, CSS, módulos JavaScript e Manrope local/OFL.

```sh
npm ci
npm run build
npm start
```

Abra `http://localhost:4173/ot-sales-pro-rodrigo-zani/`. Não abrir por `file://`. O servidor de validação exercita o subdiretório esperado do GitHub Pages.

```sh
npm test
npm run measure
```

Os testes usam servidor próprio, bloqueiam origens externas e simulam o compartilhamento nativo. Não iniciam mensagens, chamadas ou aplicativos externos. Dependências de Node, Chromium, Playwright e Lighthouse são apenas de desenvolvimento. `CHROME_PATH` permite indicar um navegador instalado; existe alternativa Chromium empacotada para Linux.

## O que evoluiu

- Hero preparado para fotografia automotiva e retrato independentes; identidade e CTA de soluções em primeiro plano.
- Dez atividades Smart Mission e quatro aplicações Smart Conversion alimentam o diagnóstico com contexto.
- Motor Smart Fleet de quatro etapas preservado, com revisão, retorno, reinício, cópia e retirada de contexto sem apagar respostas.
- Sete famílias no Smart Garage, filtros, três vistas por família, campos técnicos pendentes e CTA para diagnóstico ou revisão local.
- vCard e compartilhamento preservados; central herda contexto; funil OT permanece independente.
- 28 slots de fotografia configuráveis, quadro reservado, `picture`, fontes responsivas e validação de aprovação/caminho.

## Engenharia e evidências

| Documento | Conteúdo |
|---|---|
| [Arquitetura](docs/v02/ARCHITECTURE.md) | Camadas, componentes reutilizáveis, contratos, evolução e limites |
| [Inventário de mídia](docs/v02/MEDIA.md) | 28 slots, proporções, resoluções recomendadas e inserção das fotos |
| [Validação](docs/v02/VALIDATION.md) | Medições, capturas reais, comparação visual e pendências |
| [Desktop](docs/v02/evidence/desktop-1440.png) / [Mobile](docs/v02/evidence/mobile-390.png) | Implementação executada, sem fotografias definitivas |

## Governança

Sem backend, autenticação, trackers, cookies de marketing, coleta automática, armazenamento persistente, APIs externas ou serviços pagos. CSP com `connect-src 'none'`, `form-action 'none'`, scripts/estilos e ativos locais. `noindex, nofollow` mantido; não restringe acesso público.

A precisão do número comercial foi confirmada pela direção; divulgação e ativação continuam sem autorização. Os payloads dos canais automotivo e OT estão nulos nos ativos atuais. O build recusa número pendente configurado, e a interface mantém gates independentes. **A V0.1 e seu histórico público não foram reescritos; os registros anteriores permanecem acessíveis.**

Fotografias definitivas, dados técnicos brasileiros, versões, disponibilidade, implementadores, módulo OT, endereço permanente e abertura de canais dependem de homologação específica. URL permanente nula; nenhum QR definitivo. Após fotografias, repetir as medições.

O build gera `site/` apenas com a experiência pública; documentação, testes, evidências e dependências não compõem esse artefato. Publicar futuramente somente essa saída, após autorização independente. Nenhum workflow de deploy é criado nesta missão.
