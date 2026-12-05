# OT SALES PRO · European Signature

**V0.2.4 · Signature Fleet · Rodrigo Zani · Case 001.** Experiência estática de autoridade profissional, atividades empresariais e diagnóstico comercial contextualizado. Seu nome. Sua marca. Sua performance.

Evolução incremental sobre a [V0.2.3, preservada para rollback](https://github.com/olegariotech-site/ot-sales-pro-rodrigo-zani/tree/1ba2e78353cf7ec35f0cf647849625130f0da718). Mesma branch `feat/v02-european-signature` e PR #2 draft, direcionada à branch V0.1. Sem merge, Pages ou publicação.

## Executar

Node 22.19+; ambiente validado com Node 24.22.3. HTML, CSS, módulos JavaScript e Manrope local/OFL, sem dependências de runtime, backend ou serviços pagos.

```sh
npm ci
npm run build
npm start
```

Abra `http://127.0.0.1:4173/ot-sales-pro-rodrigo-zani/`. O build padrão `site/` **exclui os 35 candidatos fotográficos, de branding/social e seus derivados**, manifestos e evidências. Só poderá ser publicado após autorização independente. Nenhum workflow de deploy foi adicionado.

## Homologação fotográfica local

Python 3 e Pillow, presentes no ambiente validado, são usados somente para gerar variantes separadas, sem modificar originais.

```sh
npm run build:review
npm run review
```

`.local-review/site` é ignorado pelo Git e servido exclusivamente em `127.0.0.1`. Não publicar essa saída, capturas ou Lighthouse completo. Não existe parâmetro de URL ou interface que ative fotos no build público. O inventário `config/photography.json` continua sem autorizações comerciais; a entrega 02 tem bloqueio adicional pela placa de terceiro.

## Validar

V0.2.4: restaure a configuração privada antes do build local e construa as duas saídas antes dos testes afetados:

```sh
npm run build:review
npm run build
npm run package:demo
npm run test:connect
npm run measure:photography
```

V0.2.4: **173 verificações passaram**. 320/390/768/1024/1440px, zero violações axe e overflow, menu/teclado, quatro estados por canal, exclusão de endereços pendentes do payload público, dois funis, 21 vistas do Garage e ficha dinâmica no pacote offline. Os cinco bloqueios e 35 hashes originais permanecem intactos. Nenhum erro JavaScript, pop-up ou transmissão externa observado. As 133 verificações V0.2.3 e evidências anteriores permanecem arquivadas, sem repetição integral.

Lighthouse Mobile com fotos: **97/100/100, LCP 2.487,32ms (2,487s), CLS 0, TBT 0ms**. Uma rodada local na versão servida; não mede o HTML offline autocontido nem produção. LCP abaixo de 2,5s por apenas 12,68ms: margem estreita, sem garantia em outros equipamentos. Chromium158/Linux; o navegador conectado não alcançou o loopback. Notebook da direção ainda requer conferência física.

Relatórios de execução passam a usar diretórios por versão. Originais e evidências históricas não foram alterados. Capturas com fotografias ficam fora do repositório, para revisão controlada. `CHROME_PATH` permite indicar um Chromium instalado; há alternativa empacotada para Linux.

## Smart Connect e apresentação offline

Configuração pública em `assets/js/data/contacts.js`: identificação, homologação, divulgação e ativação independentes; todos os canais inativos e sem endereço. WhatsApp é prioritário; LinkedIn, Instagram e Facebook aparecem como controles de inspeção de autorizações na central/rodapé. Threads só aparece na revisão local enquanto candidato. Ícones SVG locais, sem SDKs ou widgets. OT mantém mensagem e configuração próprias.

Os endereços reais e o domínio pretendido são dados privados de homologação em `.local-review/connect-candidates.json`, ignorado pelo Git. O modelo seguro `config/connect-candidates.example.json` contém somente valores nulos. Restaure `CONFIGURACAO_LOCAL.json` do pacote privado nesse caminho para reconstruir a demonstração. Nunca envie esse arquivo ao Git. `publication.publicUrl` continua nula/não aprovada; OG público, QR definitivo e compartilhamento nativo continuam bloqueados.

`npm run package:demo` produz `.local-review/demo-v024/` após o build de revisão. Para a direção OT, **extraia o pacote entregue e abra `ABRIR_DEMO.html` no Chrome ou Edge atualizado**. Não precisa instalar ferramentas, iniciar servidor ou conectar à internet. Fonte, CSS, módulos nativos e imagens otimizadas são incorporados; os originais não são copiados. Capa conceitual, roteiro, checklist e relação de canais acompanham o pacote. Apenas WhatsApp contextual sem envio, vCard sem telefone/URL e Smart Share por texto local; saídas externas bloqueadas.

O pacote é exclusivo para apresentação local controlada, com ativos ainda pendentes; não hospedar, subir ao Git ou divulgar. Validado via `file://` em Chromium158/Linux; testar no notebook antes da reunião.

- [Relatório V0.2.4 e autorizações](docs/v024/REVIEW.md)
- [173 verificações afetadas](docs/v024/acceptance.json)
- [Lighthouse Mobile com fotografias](docs/v024/lighthouse-summary.json)

## Brand Signature & Social Experience

Marca RZ responsiva no cabeçalho/rodapé da prévia, favicon PNG/ICO, destaque amarelo em “mais longe” e engine de Open Graph estático. Os cinco ativos têm inventário separado em `config/branding-social.json`; originais preservados. Aprovação da identidade, divulgação, capa e endereço continuam pendentes.

O HTML público não emite OG/Twitter e não copia os novos candidatos ou derivados. `config/public-files.json` lista explicitamente cada arquivo central do build. Na revisão local, `social-preview.html` contém cards ilustrativos para WhatsApp/Facebook/LinkedIn; `social-metadata-fixture.html` testa os 13 campos com endereço reservado `example.invalid`, sem definir domínio de produção. Não houve envio ou validação efetiva nas plataformas.

```sh
npm run test:branding
```

- [Integração e validação V0.2.3](docs/v023/REVIEW.md)
- [Inventário independente dos cinco ativos](docs/v023/branding-social-inventory.csv)
- [Verificações relevantes](docs/v023/acceptance.json)
- [Lighthouse V0.2.3](docs/v023/lighthouse-summary.json)

## Referências anteriores preservadas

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

Os 35 originais já estavam no repositório público na base V0.2.3 recebida. A exclusão do build não torna o fonte ou histórico privado. Esta missão preserva os arquivos e não reescreve o Git.

**GO para revisão local; NO-GO para publicação.** Aguardar homologação independente, direitos das fotos, consentimentos, saneamento aprovado da placa, correspondências pendentes, perfil, módulo OT, endereço e ativação dos canais.
