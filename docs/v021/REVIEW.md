# V0.2.1 — Photography Integration | European Signature

Implementação incremental sobre `ae6e156bc851ec83990614f0845bfe534daaed06`, na branch `feat/v02-european-signature`, PR #2 existente e draft. Sem merge, Pages, deploy, trackers ou V0.3. Evidências medidas em 05/12/2026 (America/Sao_Paulo).

## Resultado

Hero automotivo com veículo inteiro, retrato responsivo usando as duas fontes aprovadas, quatro registros de entregas, showroom com seleção coerente de fotografias, aplicação empresarial Kangoo e transformação especial de acessibilidade. Refrigerado, oficina e comércio móvel permanecem reservados, sem imagens fictícias. Mantidos Smart Mission, Fleet, Conversion, filtros, compartilhamento, vCard e dois funis independentes com canais bloqueados.

A galeria de entregas usa grade no desktop e rolagem horizontal contida no celular, também acessível por teclado. Quadros têm proporção reservada, texto alternativo, variantes responsivas, carregamento tardio abaixo da dobra e fallback em falha de imagem. Transição discreta respeita movimento reduzido. A fotografia principal recebe prioridade. O retrato mantém aparência, proporção e fontes específicas por dispositivo.

## Componentes e configuração

| Camada | Arquivo / responsabilidade |
|---|---|
| Inventário e governança | `config/photography.json`: 30 arquivos, hash, peso, dimensões, observação visual, slots e licença pendente |
| Quadros compartilhados | `assets/js/data/media.js` + `assets/js/media.js`: 32 slots, política pública/local, picture, legendas e fallback |
| Galeria de entregas | `src/components/deliveries.js`: quatro registros, grade desktop e carrossel mobile |
| Composição existente | Hero, Mission/Application, Garage e Conversion consomem os mesmos slots; `app.js` preserva seleção, vista e contexto |
| Variantes e build | `scripts/prepare-media.py`, `photography.mjs`, `build.mjs`: hash dos originais, derivados separados, build público por lista explícita |
| Homologação | `serve.mjs`: loopback; `tests/v021.mjs` e `measure-v021.mjs`: verificações e medição com fotos, evidências fora do Git |

## Correspondência visual

Os 30 originais foram abertos e inspecionados em pranchas; as quatro entregas também foram examinadas individualmente em tamanho original. Todos são WebP; 4.322.090 bytes no total; 30 hashes SHA-256 distintos. Dimensões, pesos, hashes, papéis e observações individuais: `photography-inventory.csv` e `../../config/photography.json`. Não houve gravação nos originais. A conferência de hash é executada antes de cada build.

| Família / grupo | Decisão de integração local |
|---|---|
| Master Pro | Os três candidatos mostram Master, detalhe frontal e painel; placa estrangeira no exterior e equipamento não comprovado. Não se conclui geração ou versão Pro brasileira. Os três slots permanecem reservados. Não se afirma que o veículo seja incompatível: a correspondência exata está pendente. |
| Master Furgão | O arquivo chamado `exterior` mostra cabine: realocado para Galeria. Exterior recebe a Master furgão do candidato Hero. Interior recebe compartimento de carga. O arquivo `gallery` é detalhe de multimídia e fica como alternativa no inventário, sem atribuição enganosa. |
| Master Vitré | Duas perspectivas da carroceria envidraçada são usadas condicionalmente para curadoria; configuração de assentos e distinção final Vitré/Minibus dependem de homologação. O candidato `interior` mostra a traseira externa e está bloqueado nesse slot. |
| Master Minibus | Exterior frontal e lateral coerentes com carroceria de passageiros; não inferimos ano, lotação ou versão Executiva. O candidato `interior` é frente externa e está bloqueado nesse slot. |
| Master Chassi Cabine | Frente em perspectiva, lateral de chassi e detalhe de painel coerentes visualmente. Equipamento, ano e versão final continuam pendentes. |
| Kangoo | Frente em perspectiva; Galeria contém detalhe frontal, não lateral/traseira. Interior é detalhe vertical dos comandos de climatização, mantido inteiro. Não é mostrado como painel completo. |
| Kangoo E-Tech | Geração visual distinta da Kangoo flex, coerente com a família E-Tech encontrada na fonte brasileira. Frente, traseira e cabine; nenhuma inferência de autonomia, acabamento ou ano. Fotografia da cabine inclui pessoa. |
| Retratos | Desktop 900×1200, mobile 600×800. Retrato produzido com auxílio de IA, conforme direção; não é registro documental. Não foi gerada ou alterada a aparência. |
| Hero / aplicação / transformação | Hero: Master furgão em estúdio azul, composição sem deformar veículo. Aplicação: Kangoo em ambiente empresarial, original vertical, enquadramento CSS corta apenas fundo. Especial: Master adaptada com acesso por cadeira de rodas; sem alegação de implementador, homologação ou disponibilidade. |
| Entregas | Quatro registros fornecidos como reais pela direção; sem identificar terceiros, empresas, datas ou resultados. Proporção integral preservada com `contain`, sem inventar legendas factuais. |

Dos 21 slots do Garage, 16 recebem fotografia na prévia e cinco permanecem reservados por correspondência insuficiente (três Pro e dois interiores incorretos). Um exterior é reaproveitado do Hero. Os 30 arquivos estão inventariados; 24 originais contribuem com a experiência, considerando as duas fontes do retrato. Os outros seis são cinco associações bloqueadas e uma alternativa de detalhe.

Comparação de referência, sem novas cópias de fotos externas: páginas oficiais brasileiras de [Master Pro](https://www.renault.com.br/veiculos-utilitarios/master-pro.html), [Master Furgão](https://www.renault.com.br/veiculos-utilitarios/master-furgao.html), [Master Vitré](https://www.renault.com.br/veiculos-utilitarios/master-vitre.html), [Kangoo E-Tech](https://www.renault.com.br/electric-vehicles/kangoo-e-tech.html), [gama utilitária](https://www.renault.com.br/veiculos-utilitarios.html) e [transformações](https://www.renault.com.br/venda-direta/transformacoes.html). Essas páginas não comprovam a versão de cada arquivo entregue nem concedem licença comercial. As URLs originais individuais não estão embutidas nos WebPs; não foram inventadas ou reconstruídas a partir dos nomes.

## Direitos e privacidade

**Todos os 30 ativos estão pendentes de liberação comercial documentada.** Nenhum é aprovado para publicação no inventário. O perfil e o módulo OT continuam sujeitos às aprovações já existentes; os canais não foram ativados.

Há pessoas identificáveis nas quatro entregas. Na foto `02-master-bau-entrega.webp`, é visível uma placa de veículo de terceiro na borda esquerda, além de etiqueta no para-brisa. Portanto **não é possível confirmar ausência de informações pessoais indevidas**. Não transcrevemos a placa nem dados de terceiros para os relatórios. Divulgação exige consentimentos e saneamento aprovado em cópia derivada ou substituição. Os outros registros contêm etiquetas e/ou objetos de entrega: não identifiquei CPF, telefone ou dados de cliente legíveis na inspeção, mas a revisão final continua necessária. Originais não foram retocados. Pessoas presentes em imagens oficiais também dependem das condições de licença.

O retrato com auxílio de IA é registrado internamente no inventário e neste documento. Não é apresentado como prova documental, depoimento ou entrega real.

## Separação dos artefatos

- `npm run build`: gera `site/`, sem a pasta de fotografias, derivados, manifestos privados ou capturas. Cópia explícita apenas de CSS, JS, fonte local e ícone. Uma marcação antiga `approved` sozinha não libera candidatos sem evidência no registro de autorização.
- `npm run build:review`: geração explícita de `.local-review/site` e 71 variantes WebP em diretório separado. Pillow redimensiona sem ampliar, sem mudar características, remover marcas ou escrever no original. Fontes mobile/desktop do retrato são separadas.
- `npm run review`: serve somente em loopback `127.0.0.1`, sob o subdiretório previsto. Não existe ativação via URL, storage ou interface pública. A prévia tem aviso visível de homologação local e direitos pendentes. **Essa saída não é publicável.**
- Inventário e relatórios técnicos sem reproduções podem acompanhar a PR. Capturas com fotos, miniaturas, comparativos e Lighthouse completos ficam fora do Git. Não há workflow de publicação.

**Limite importante:** os 30 originais já estavam no repositório público no HEAD recebido. A exclusão do build impede sua inclusão em `site/`, mas não torna os arquivos-fonte ou o histórico privados. Não houve exclusão ou reescrita do histórico; esta missão preserva os originais. Antes de qualquer divulgação, a direção deve resolver a licença e a exposição já existente.

## Validação

159 verificações fotográficas passaram, incluindo 30 hashes, 30 URLs diretas indisponíveis no servidor público, ausência de originais/variantes/referências no payload, isolamento loopback, sete famílias × três vistas, cinco associações bloqueadas, remapeamento Furgão, fontes do retrato, seis imagens inferiores com lazy loading, quatro entregas, teclado, recuperação após 404, Fleet contextualizado e funis bloqueados. Cinco larguras: 320, 390, 768, 1024 e 1440 px; zero overflow da página e zero violações axe. O carrossel tem rolagem própria intencional.

110 regressões da V0.2 passaram em seis larguras (inclui 360 px), cobrindo Mission, Fleet, Garage, contatos, vCard, compartilhamento simulado, foco, menu, movimento reduzido e conteúdo sem JavaScript. Zero erros JS e zero tentativas externas. O cenário de falha contém um 404 controlado para provar fallback, sem erro JS. Nenhum app, mensagem ou chamada real foi iniciado.

Resumos: `acceptance.json`, `regression-summary.json`, `lighthouse-summary.json`. As evidências antigas foram preservadas. A suíte anterior passou a aceitar diretório de saída e o total de 32 slots (28 + quatro entregas); as demais verificações foram mantidas.

Capturas reais: desktop 1440×1000 e mobile 390×844, página completa, hero, Garage e entregas, além de comparação lado a lado V0.2/V0.2.1. Capturas V0.2 foram feitas no HEAD recebido antes da integração. Pranchas exibem os 30 originais para curadoria, sem confundir todos os candidatos com imagens elegíveis.

Ambiente: Node 24.22.3, Chromium 158 Linux via Playwright. O navegador Edge conectado não alcançou o loopback do ambiente; não se alega teste físico. Safari/iOS, Android físico e produção não foram testados. Full-page screenshots carregam fotos abaixo da dobra antes da captura; isso não muda o lazy loading do build ou a medição Lighthouse.


## Performance efetivamente medida

| Métrica | Meta local | V0.2 (sem fotos, medição arquivada) | V0.2.1 (com fotos, local) |
|---|---:|---:|---:|
| Performance | ≥95 | 100 | 98 |
| Accessibility | 100 | 100 | 100 |
| Best Practices | 100 | 100 | 100 |
| LCP | ≤2,5 s | 1.20 s | 2.26 s |
| CLS | ≤0,1 | 0 | 0 |
| TBT | Informativa | 0 ms | 0 ms |

Lighthouse 13.6.0, medição final em 05/12/2026 às 14h04 (São Paulo), mobile simulado 412×823 / DPR 1,75, CPU 4×, RTT 150 ms e throughput 1.638,4 Kbps. Cache/storage reiniciados. A primeira leitura também foi 98/100/100; repetiu-se somente após corrigir contenção dos quadros no celular, não para escolher melhor pontuação. A versão final usa a leitura posterior, sem outras tarefas de teste concorrentes. Nenhuma imagem foi retirada da prévia para elevar a nota.

Medições laboratoriais locais, não garantia de experiência real em produção ou dispositivo físico. São rodadas em momentos distintos; a comparação com V0.2 é informativa, sem experimento controlado. O Lighthouse ainda aponta oportunidade de entrega de imagens, latência de documento e CSS crítico; mantida a qualidade fotográfica e evitada otimização artificial do servidor de laboratório. O build público com placeholders não foi apresentado como resultado da versão fotografada.

## Parecer

**GO para revisão técnica local e controlada. NO-GO para publicação demonstrativa ou comercial.** Metas laboratoriais alcançadas; ainda pendem direitos Renault/Grupo Sinal, consentimentos das pessoas, placa de terceiro, correspondência das cinco associações bloqueadas, homologação condicional Vitré/Minibus e transformação, perfil, módulo OT, endereço e ativação independente dos canais. Aguardar homologação da direção; não realizar merge.
