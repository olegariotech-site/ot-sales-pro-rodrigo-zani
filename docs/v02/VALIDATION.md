# V0.2 — Validação e homologação estrutural

## Parecer

**GO para homologação estrutural.** O incremento está preparado para revisão independente e posterior seleção fotográfica. Não autoriza merge, Pages, publicação, divulgação de contatos ou ativação comercial. Fotografias definitivas, conteúdo técnico e canais permanecem pendentes de aprovações específicas.

## Execução e limites

Medição final em 04/12/2026, 21:06:08, horário de Brasília. Lighthouse 13.6.0, Chromium 158 Linux, emulação mobile 412×823; rede simulada (RTT 150 ms, throughput 1.638,4 Kbps), CPU 4×. Servidor local no subdiretório previsto. São medidas da versão de placeholders, sem fotografias definitivas; não são resultados de produção, aparelho físico ou garantia futura.

O navegador conectado foi tentado primeiro e retornou connection refused para o servidor local do ambiente. Verificação, capturas e interações executadas com Playwright/Chromium local. Testes com origens externas bloqueadas e compartilhamento nativo substituído antes das interações; nenhuma chamada, mensagem ou aplicativo externo foi iniciado.

| Indicador | Meta | Medido |
|---|---|---|
| Lighthouse Mobile — desempenho | ≥95 | 100 |
| Acessibilidade | 100 desejado | 100 |
| Boas práticas | — | 100 |
| LCP | ≤2,5 s | 1.20 s |
| CLS | ≤0,1 | 0 |
| TBT | — | 0 ms |

**110/110 checks aprovados.** Regressão dos fluxos da V0.1 e cobertura nova das dez missões, quatro aplicações, contexto, mídias, gates e menu mobile. Zero erros JavaScript/console, zero tentativas de requisição externa e nenhuma violação axe nas larguras 320, 360, 390, 768, 1024 e 1440 px. Sem overflow horizontal nessas larguras. O modal mobile também foi verificado com axe. As verificações automáticas não substituem avaliação humana completa de acessibilidade nem homologação em telefone físico.

Incluídos: campos obrigatórios, quatro etapas, voltar, editar, limpar e copiar; contexto por missão, aplicação e modelo; retorno de foco e Escape; vCard sem contato pendente; share nativo simulado, clipboard e cópia manual após recusa; sete famílias e quatro filtros; exterior/galeria/interior e reinício coerente da vista ao trocar família; menu mobile; movimento reduzido; conteúdo estático sem JavaScript; contratos de picture/srcset/dimensões, rejeição de caminho externo e mídia não aprovada; confirmação de número sem autorização de canal; ausência de números pendentes no payload atual.

O manifesto registra 21 arquivos públicos, 100.8 KiB sem compressão, incluindo licença da fonte. Saída exclui testes, documentação, evidências e dependências. Relatório Lighthouse completo mantém as oportunidades de melhoria do servidor local (compressão), dependências de CSS/fonte e recursos que bloqueiam renderização; a nota 100 não elimina esses apontamentos.

## Capturas reais e comparação visual

Capturas completas: desktop 1440×1000 e mobile 390×1000; fluxo contextual também capturado em viewport 390×844. Concept board gerado antes da implementação: /workspace/scratch/2f2e0c77c895/generated_images/exec-8a0f2061-e38a-4162-9823-0371728b9dbe.png. É uma prancha de referência com desktop e mobile, não uma captura funcional nem conteúdo aprovado pelo profissional; não é ativo público do site. A comparação foi feita com view_image, incluindo a prancha e as capturas finais.

| Ponto | Referência e conferência | Ajuste ou diferença intencional |
|---|---|---|
| Copy do hero | Título, subtítulo, identidade e CTA de soluções do briefing | Preservados; rótulo SIGNATURE FLEET e edição identificam o produto |
| Composição | Duas mídias, principal e retrato, com numeração e faixa de autoridade | Desktop com retrato sobreposto; mobile mantém sobreposição para limitar altura sem ocultar texto/CTA |
| Paleta/tipografia | Carbono, grafite, branco, amarelo e titanium; títulos sans fortes | Tokens preservados, Manrope local; sem gradientes ou marcas de montadoras |
| Mission/Fleet | Entrada por dez atividades e painel de quatro etapas | Separados em seções consecutivas para manter dez atividades e instruções legíveis; slot de aplicação geral adicional exigido pelo briefing |
| Garage | Lista, mídia principal, três vistas e CTA contextual | Sete famílias corretas; dados técnicos em details; tamanho da seta corrigido e coberto por check |
| Aplicações | Quatro categorias editoriais | Sem alegação de disponibilidade; corrigido nome acessível dos links para acompanhar texto visível |
| Contraste/estados | Legendas discretas e seleção amarela | Corrigida cor dos números em superfícies claras; foco, seleção, hover e movimento reduzido conferidos |
| Mobile | Ordem de leitura, alvos e quebra de linhas | Dez atividades visíveis; sete modelos em grade de botões em lugar do select da prancha; nenhuma categoria escondida |
| Continuidade | Consultoria, Share, central e OT independente | Blocos completos com avisos e estados reais; nenhuma ação ilustrativa inerte |

Diff de copy acima da dobra: conceito estratégico do briefing preservado, sem indicadores novos. Corrigidas formulações da imagem de conceito que sugeriam identificar a “solução ideal” ou indicar melhores opções: o produto prepara atendimento, sem recomendar tecnicamente ou prometer resultado. Placeholders de mídia são intencionais e exigidos nesta etapa. Diferenças de ritmo da prancha decorrem da página real com todos os estados e avisos; não se alega reprodução pixel a pixel de uma prancha condensada.

A composição e os fluxos foram conferidos contra a direção visual, sem defeitos de layout conhecidos nas dimensões verificadas. Nenhuma fotografia ou aparência fictícia do Rodrigo foi gerada para o site.

## Evidências

- [Aceitação](evidence/acceptance.json), [Lighthouse HTML](evidence/lighthouse-mobile.html), [resumo Lighthouse](evidence/lighthouse-summary.json) e [manifesto](evidence/public-manifest.json).
- [Desktop completo](evidence/desktop-1440.png), [mobile completo](evidence/mobile-390.png), [Garage interior](evidence/desktop-garage-interior.png), [resumo contextual mobile](evidence/mobile-mission-summary.png).
- [Arquitetura e contratos](ARCHITECTURE.md) e [inventário dos 28 slots](MEDIA.md).

## Pendências

1. Homologação estrutural independente da direção OT.
2. Fotografias originais selecionadas, autorização de divulgação, refinamento individual, alt e enquadramentos desktop/mobile. Nenhuma fotografia foi adicionada nesta missão.
3. Confirmação final do perfil/vínculo; número já confirmado, mas publicação e ativação exigem autorização específica.
4. Dados técnicos, versões, disponibilidade, implementadores e homologações brasileiras. Todas as aplicações continuam sendo possibilidades em análise.
5. Aprovação independente do módulo OT, endereço permanente, compartilhamento com URL e eventual QR.
6. Repetir testes proporcionais e Lighthouse com fotografias definitivas. Até lá, as notas atuais não representam a versão fotográfica.

A correção de exposição de contatos vale para os ativos gerados atuais. Histórico Git e evidências V0.1 permanecem públicos e preservados; não houve eliminação retroativa. Sem merge, Pages, ativação externa, tracking, backend ou alteração de outro repositório.
