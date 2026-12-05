# OT SALES PRO V0.2.2 — Signature Design Refinement

**Resultado:** GO para revisão técnica e visual local. NO-GO para publicação. Evolução incremental da V0.2.1 `643d00fcadb2d8c7562ffead343a879b2ddfabd6`, preservada como rollback. Mesma branch `feat/v02-european-signature`, mesma PR #2 draft. Nenhum merge, Pages, tracker, canal ativado ou V0.3.

## Decisões de design

O visitante é o responsável pela operação empresarial, buscando uma conversa consultiva sobre utilitários/frotas. A abertura prioriza identificação do profissional e descoberta de soluções; no Garage, diagnosticar com o modelo escolhido é a ação dominante. Preparar conversa permanece disponível como ação secundária, sem ativar envio.

| Superfície | V0.2.1 → V0.2.2 | Consequência |
|---|---|---|
| Hero | Retrato sobreposto ao quadro automotivo → assinatura com retrato junto ao nome, antes da mensagem; fotografia maior em quadro 6:5 | Rodrigo aparece no início da tela mobile; veículo inteiro, sem sobreposição, com presença maior |
| Tipografia e cor | Escalas pequenas e amarelo no título → Manrope, corpo 16 px, legendas 12–14 px, títulos maiores e amarelo concentrado em ações/seleção | Melhor leitura e hierarquia comercial; texto Carbon sobre ações amarelas |
| Autoridade | Faixa compacta → composição editorial em Graphite, abordagem consultiva e indicadores históricos | Experiência legível e contextualizada, com ressalva de homologação preservada |
| Entregas | Quadros uniformes com espaço residual → cada imagem em sua proporção original, alinhamento superior e espaçamento constante | Fotos completas, acervo com leitura editorial, sem cortes, nomes ou depoimentos inventados |
| Garage | Três colunas e lista de botões em painel escuro → superfície White, faixa horizontal de modelos, fotografia maior e controles de vista discretos | Seleção mais clara, menos sobrecarga, detalhe técnico progressivo e uma ação prioritária |
| Vistas bloqueadas | Placeholder com palavra GARAGE em destaque → estado editorial “Vista em curadoria” | Indisponibilidade clara, sem simular aprovação fotográfica |
| Conversion | Quatro cards equivalentes → aplicação especial com foto em destaque, demais aplicações como possibilidades editoriais | Foto real candidata protagonista; refrigerado, oficina e comércio continuam preparados sem fotografia fictícia |
| Ritmo | Contraste editorial ampliado | Carbon → Graphite → Carbon → White → Fleet em fundo claro com painel Carbon → Garage White → Conversion Graphite → fechamento Carbon |

O azul foi preservado como parte da fotografia fornecida, equilibrado por Carbon e tipografia White. Não houve filtro cromático, mudança de carroceria, remoção de marca ou escrita no original. O enquadramento CSS do Hero recorta fundo e amplia uniformemente a fotografia, mantendo a representação completa do veículo, conferida nas capturas desktop/mobile. As demais fotos do Garage permanecem com `contain`.

A foto ampliada ganhou uma variante local adicional de 1920 px e ajuste de `sizes` coerente com o enquadramento; 72 variantes locais, sem ampliação dos originais. Nenhuma é adicionada ao build público ou ao Git.

Referências usadas: somente o Reference Lock fornecido pela direção. Lamborghini: contraste e geometria industrial; Ferrari: espaço negativo e protagonismo fotográfico; Apple: seleção e informação progressiva; BMW: retângulos, precisão e legibilidade. Não se acessou Refero nem se realizou novo benchmarking. Não se importou fonte, marca, imagem ou código dessas referências. Foram recusados sobreposição de fotos, sombras decorativas, gradientes, vidro, texto sobre o veículo e recortes que comprometessem sua fidelidade. O fundo fotográfico ocupa seu quadro inteiro, enquanto o texto permanece sobre Carbon para garantir contraste.

Padrões aplicados com escopo mínimo: abertura comercial, catálogo fotográfico, confiança editorial e divulgação progressiva. Mantida a arquitetura de configuração e os fluxos comerciais existentes. Composição, estilos e renderizador técnico foram alterados; Fleet, missões, contatos e compartilhamento mantêm seus contratos.

## Correção da ficha dinâmica

A V0.2.1 renderizava `model-technical` somente no HTML inicial. `updateModel()` atualizava nome, fotografia, ressalva e fonte, mas não renderizava novamente a ficha. Os campos vazios comuns aos modelos mascaravam a inconsistência.

`assets/js/technical.js` agora é o único renderizador da carga inicial e das trocas dinâmicas. `updateModel()` substitui o conteúdo de `model-technical`, preserva a abertura do `details` e atualiza, no mesmo componente, a referência explícita ao modelo e o link oficial correspondente. Seleção por filtro usa esse mesmo fluxo. Dados técnicos não homologados continuam vazios, com os avisos anteriores.

Evidência de execução em `design-acceptance.json`: sequência dos sete modelos com `selected`, `technicalId`, `technicalName`, `source`, estado expandido e conteúdo efetivamente observado. Também foram exercitados os filtros Passageiros/Elétrico e a seleção por teclado. A captura `technical-kangoo-e-tech-390.png`, entregue nas evidências privadas, mostra a ficha aberta da Kangoo E-Tech após as trocas. Fixtures sintéticas de teste verificam o bloqueio/escape do contrato e não entram no catálogo ou na experiência.

## Validação efetiva

| Grupo | Resultado |
|---|---:|
| Novas verificações de design e ficha técnica | 73/73 |
| Verificações fotográficas preservadas | 159/159 |
| Regressões comerciais V0.2 | 110/110 |
| Erros JavaScript / console inesperados | 0 |
| Tentativas externas durante os testes | 0 |
| Violações axe nas cinco larguras com fotos | 0 |

Larguras obrigatórias: 320, 390, 768, 1024 e 1440 px, todas sem overflow da página. A regressão pública inclui adicionalmente 360 px. As faixas de modelos e entregas têm rolagem horizontal intencional, contida e acessível por teclado. Nenhum aplicativo, chamada ou mensagem foi iniciado; compartilhamento/clipboard simulados e origens externas bloqueadas.

No mobile de 390 px, o retrato inicia em aproximadamente 187 px do topo. Hero: 36,27 px nessa largura, 32 px em 320 e 76,32 px em 1440. Corpo: 16 px. Títulos principais avaliados: 28–47,52 px. Sem sobreposição entre os quadros do retrato e veículo, sombras ou gradientes computados. Manrope preservada, foco visível, movimento reduzido, dimensões explícitas, lazy loading e fallback 404 com recuperação preservados. No desktop de 1440, o quadro do Garage mede aproximadamente 901 px, mais de metade da largura da tela.

| Métrica | Meta | V0.2.1 arquivada | V0.2.2 com fotos |
|---|---:|---:|---:|
| Lighthouse Performance | ≥95 | 98 | 98 |
| Accessibility | 100 | 100 | 100 |
| Best Practices | 100 | 100 | 100 |
| LCP | ≤2,5 s | 2,26 s | 2,41 s |
| CLS | ≤0,1 | 0 | 0 |
| TBT | Informativa | 0 ms | 0 ms |

Lighthouse 13.6.0 / Chromium 158 Linux, uma rodada final em 05/12/2026 às 14h48 (São Paulo), mobile 412×823/DPR 1,75, CPU 4×, RTT 150 ms, throughput 1.638,4 Kbps, cache/storage reiniciados. Executado depois dos testes, sem tarefas concorrentes de navegador. Não se retiraram imagens nem se alterou o servidor para favorecer a pontuação. `lighthouse-summary.json` contém parâmetros e resultados; o relatório completo tem miniaturas e fica fora do Git. V0.2.1 e V0.2.2 foram medidas em momentos distintos; comparação informativa, não experimento controlado. Aumento de aproximadamente 0,15 s no LCP, com as metas preservadas.

## Evidências e reprodução

Antes: capturas reais da V0.2.1 no HEAD recebido, feitas antes das alterações. Depois: execução V0.2.2 em desktop 1440×1000 e mobile 390×844. Cada conjunto inclui viewport, página completa, Hero, identidade, entregas e Garage. Comparativos colocam os mesmos viewports lado a lado; não são mockups. Fotografias abaixo da dobra são decodificadas antes das capturas completas, sem mudar o lazy loading do build ou a medição Lighthouse.

```sh
npm run build:review
npm run build
npm run test:design
npm run test:photography
npm test
npm run measure:photography
```

Prévia: `npm run review`, exclusivamente em loopback, sob `/ot-sales-pro-rodrigo-zani/`. O Edge conectado retornou `ERR_CONNECTION_REFUSED` ao tentar acessar o loopback do ambiente; os testes e capturas foram executados com Chromium local conforme o escopo de validação automatizada. Não houve validação em dispositivo físico, Safari/iOS ou produção.

Os scripts passaram a separar a saída de evidências por versão. Documentação e evidências antigas em `docs/v021`, `docs/v02` e `docs/evidence` permanecem intactas. Capturas e relatórios completos com fotos são entregues de forma privada, fora do repositório. Resumos sem reproduções acompanham esta revisão.

## Governança preservada

30 originais intactos, conferidos por SHA-256 antes do build e nos testes; nenhuma modificação em `assets/images/`. Mantidas 16/21 vistas, com cinco bloqueios (três Pro e interiores Vitré/Minibus), associações condicionais, fontes mobile/desktop do retrato e seu registro interno de auxílio de IA. Nenhum dado técnico, reconhecimento, cliente, data, depoimento ou resultado comercial foi inventado.

Todos os direitos comerciais continuam pendentes. A entrega 02 ganhou bloqueio explícito no inventário e no validador do build: a placa de terceiro exige tratamento e aprovação, além dos consentimentos. O original não foi retocado. A prévia local pode mostrar o candidato para revisão controlada; a publicação continua bloqueada. Originais e variantes de todos os candidatos são excluídos de `site/`, e não existe chave de URL/interface para liberar fotos. `noindex,nofollow`, CSP, dois funis independentes e canais desativados permanecem.

Os originais já estavam no repositório público na base recebida. Excluir do build não torna o fonte/histórico privado; nenhuma reescrita ou remoção retroativa foi feita. O commit V0.2.1 permanece ancestral e é a referência de rollback. Main e Pages permanecem sem alteração. Aguardar revisão independente e homologação da direção OT.
