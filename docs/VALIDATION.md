# V0.1 Genesis · engenharia e homologação

## Base e escopo

- Repositório exclusivo: `olegariotech-site/ot-sales-pro-rodrigo-zani`.
- Base inicial/main: `555fa6bd6c2d9511f91d9e1e367ab98159531d15` (Initial commit; apenas README).
- Branch: `feat/v01-signature-fleet-genesis`.
- Nenhum outro repositório foi modificado. Sem merge, Pages, domínio ou deploy.

## Referências aproveitadas

- OT SALES PRO original (main consultada: `4fcade56ff6fa5b43810b5a0e0a979d61a93956f`): leitura do README, configuração de perfil, arquitetura de ativos locais, utilitários de HTTPS/cópia/vCard e estrutura de medição. Reaproveitados conceitos de separação de configuração, estado em memória, cartão, compartilhamento e canal B2B. A interface e o motor Fleet foram escritos para este caso; não foi copiado o projeto inteiro, a biografia, o retrato ou o catálogo demonstrativo original.
- Demonstração pública original: a leitura pela ferramenta web falhou; a análise técnica usou os arquivos do repositório. Não foi declarada inspeção visual desse endereço.
- Projeto Manus: `https://rodrigoren-bwxvnsqq.manus.space/landing.html` retornou HTTP 404 em 04/12/2026. Nenhum material ou afirmação foi recuperado desse endereço.
- Dados profissionais: briefing da direção OT, recuperados do próprio profissional em abril/2026. Não foram atualizados por inferência.

### Fontes oficiais do catálogo — consultadas em 04/12/2026

| Famílias | Fonte |
|---|---|
| Master Pro, Master Chassi, Kangoo e conjunto da linha | https://www.renault.com.br/veiculos-utilitarios.html |
| Master Furgão | https://www.renault.com.br/veiculos-utilitarios/master-furgao/versoes-e-precos.html |
| Master Vitré | https://www.renault.com.br/veiculos-utilitarios/master-vitre/versoes-e-precos.html |
| Master Minibus | https://www.renault.com.br/veiculos-utilitarios/master-minibus/versoes-e-precos.html |
| Kangoo E-Tech | https://www.renault.com.br/electric-vehicles/kangoo-e-tech.html |

A presença no catálogo da fabricante valida a nomenclatura da família, não estoque, prazo ou oferta do Grupo Sinal. “Master Chassi Cabine” descreve a família apresentada como Master Chassi pela fabricante; nenhuma configuração de carroceria é prometida. “Executiva” permanece como referência histórica explicitamente não confirmada no detalhe do Minibus. Não foram publicados preços, capacidade, autonomia, ficha técnica ou condições financeiras. As descrições são convites à análise consultiva, sem resultados garantidos.

## Direção visual e ativos

Carbono `#101114`, grafite `#27292D`, branco `#F5F5F5`, amarelo `#FFCC00`, titanium `#A7ADB5`. Manrope local (OFL); licença em `assets/fonts/Manrope-OFL.txt`. Fonte reaproveitada dos ativos licenciados do OT SALES PRO. Setas SVG vetoriais simples, quadrado de identidade e placeholders tipográficos autorais em código. Nenhuma fotografia, retrato sintético, marca gráfica Renault ou imagem de veículo foi reutilizada sem autorização. Zero imagens fotográficas nesta versão: a futura inclusão exige otimização responsiva e nova medição.

Composição: P01 no hero, P03 nos indicadores com ressalva, P07 no resumo/atendimento, P10 na leitura editorial e P08 no processo. Referências de função: clareza comercial, hierarquia editorial e componentes acessíveis. Não aplicados comparação, preços, carrosséis automáticos ou efeitos pesados. No mobile, identidade e CTA antecedem o placeholder; depois seguem autoridade, qualificação, catálogo, soluções, processo, compartilhar e atendimento.

### Conferência visual

Conceito gerado antes da implementação: `generated_images/exec-c3aa57d1-7b8d-4af1-9eba-e404bac04c06.png` no diretório de trabalho pai; não é ativo do site e não foi incorporado ao repositório. É uma referência de composição, não uma captura funcional nem conteúdo aprovado pelo profissional. Capturas de implementação em `docs/evidence/`.

A tentativa inicial pelo navegador conectado falhou por timeout. O navegador remoto não conseguiu alcançar o localhost (connection refused). Verificação e capturas foram feitas por Playwright/Chromium local. Comparação com `view_image` entre o conceito e a implementação; desktop 1440×1000, mobile 390×1000; fluxo final também exercitado em 390×844 (capturas completas também disponíveis). Conceito nativo 1024×1536 como prancha condensada; página implementada em seções legíveis, não comprimida para caber nessa prancha.

| Ponto inspecionado | Conceito e implementação | Decisão |
|---|---|---|
| Hero e copy | Hierarquia ampla, título em três linhas e amarelo itálico | Preservados; navegação e identidade do briefing |
| Paleta e superfície | Carbono, cinzas neutros e amarelo | Tokens exatos da direção; nenhum glassmorphism |
| Mídia | RZ contornado e placeholder identificado | Mantido em código, sem inventar retrato |
| Smart Fleet | Painel escuro sobre seção clara, quatro etapas e opções nativas | Implementado com resumo e revisão adicionais exigidos pelo fluxo |
| Garage | Placeholder, detalhe e lista de modelos | Preservada a família visual; corrigidos modelos inventados na imagem do conceito para as sete famílias verificadas |
| Soluções e processo | Linhas editoriais e três etapas | Sete necessidades do briefing substituem os rótulos genéricos da imagem |
| Compartilhamento e canais | Faixa clara; atendimento escuro e rodapé OT independente | Avisos claros de aprovação e cartão demonstrativo |
| Tipografia e espaçamento | Sans grotesca, títulos fortes, legendas monoespaçadas | Fonte local Manrope; espaçamento expandido para leitura real |
| Mobile | Mesma ordem de leitura e ações acessíveis | Coluna única, listas abertas, filtros quebram linha; corrigidos espaços junto às quebras de título |

Diff do texto acima da dobra: título e subtítulo do briefing preservados; nenhum prêmio ou resultado novo. Diferenças intencionais em relação à imagem: texto da trajetória e avisos ampliados para refletir dados pendentes; imagens permanecem placeholders conforme autorização do usuário; modelo e soluções da imagem corrigidos conforme briefing/fontes; QR é somente aviso; nenhuma alegação “indicamos as melhores opções” ou “resultado garantido”. A fidelidade foi conferida contra a direção de composição, com essas correções deliberadas de conteúdo e ritmo. A qualidade fotográfica cinematográfica depende dos ativos autorizados.

## Resultados medidos

Medição local em 04/12/2026, 19:34:21 (Brasília). Lighthouse 13.6.0, Chromium 158 Linux; emulação mobile 412×823, rede simulada (RTT 150 ms, throughput 1.638,4 Kbps), CPU 4×. Uma execução final da página gerada após correção de espaçamento mobile. Não é medição em produção nem em aparelho físico.

| Indicador | Meta | Resultado |
|---|---|---|
| Lighthouse Mobile — desempenho | ≥95 | 100 |
| Acessibilidade | 100 | 100 |
| Boas práticas | — | 100 |
| LCP | ≤2,5 s | 1.20 s |
| CLS | ≤0,1 | 0 |
| TBT | — | 0 ms |

- **58/58 checks aprovados** na execução final. Estado/revisão/retorno/reinício do Fleet, mensagens contextuais, separação OT, gates de aprovação, filtros, vCard, compartilhamento nativo simulado, alternativas de cópia, teclado, Escape e foco verificados.
- Zero violações axe em 320, 360, 390, 768, 1024 e 1440 px; modal do resumo também sem violações. Isto não substitui auditoria humana completa de acessibilidade.
- Sem rolagem horizontal nessas seis larguras; sem erros JavaScript ou console. Sem requisições externas tentadas durante os testes, com bloqueio preventivo de qualquer origem externa e share nativo substituído antes da interação. Nenhum aplicativo externo ou mensagem real foi iniciado.
- Movimento reduzido respeitado; identidade e catálogo acessíveis sem JavaScript. Recarregar limpa as escolhas; localStorage e sessionStorage vazios.
- Corrigidos na validação: aviso de demonstração fora de landmark e espaços entre trechos de títulos quando a quebra desktop é ocultada no mobile.
- A imagem do conceito e capturas finais foram inspecionadas com view_image: copy, hierarquia, cor, fonte, botões, mídia, catálogo, soluções e ordem mobile. Sem defeito de layout conhecido nas dimensões verificadas; desvios intencionais descritos acima.
- Manifesto SHA-256 dos 13 arquivos públicos em public-manifest.json; payload sem compressão de aproximadamente 78 KB, incluindo licença da fonte. Build exclui documentação, testes e dependências.
- Relatório Lighthouse completo preserva oportunidades de melhoria: dependências de CSS/fonte e ausência de compressão no servidor local. Não foram escondidas apesar da nota 100. As métricas representam a versão sem fotografias e precisam ser refeitas após inserção de mídia.

Evidências: [aceitação](evidence/acceptance.json), [Lighthouse HTML](evidence/lighthouse-mobile.html), [resumo Lighthouse](evidence/lighthouse-summary.json), [manifesto](evidence/public-manifest.json), [desktop completo](evidence/desktop-1440.png), [mobile completo](evidence/mobile-390.png), [resumo Fleet mobile](evidence/mobile-fleet-result.png).

**Parecer: GO técnico para publicação demonstrativa controlada após revisão independente e autorização da direção OT. NO-GO comercial até as confirmações e autorizações abaixo.** O GO técnico não ativa Pages, não autoriza merge e não libera os contatos.

## Pendências e autorização

1. Confirmar com Rodrigo nome, cargo, Grupo Sinal, unidade Alphaville, experiência de 25+/8/4 anos e WhatsApp `+55 19 99297-7109` antes do uso comercial.
2. Receber autorização expressa de divulgação e fotografia do Rodrigo; aprovar imagens dos modelos e respectivas licenças.
3. Confirmar versões, disponibilidade e eventual transformação “Executiva” com a concessionária. Os sete itens são catálogo editorial.
4. Aprovar módulo de conversão OLEGARIO TECH. Continua visível como demonstração sujeita à aprovação, com WhatsApp bloqueado.
5. Homologar endereço permanente antes de incluir URL em compartilhamento/vCard e gerar QR definitivo.
6. Revisão independente da direção OT antes de merge/Pages; homologação em celular físico após eventual publicação demonstrativa autorizada.

Não há aprovação comercial implícita nos resultados técnicos. Fotografias, liberação de canais e mudança do endereço exigem validação proporcional posterior.
