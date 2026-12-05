# V0.2 — European Signature

## Resultado e preservação

Evolução estrutural do case Rodrigo Zani, baseada exclusivamente no HEAD V0.1 `df10d75537c3c3fc718eed6885bbc4b28f4e3b87`. Nova branch `feat/v02-european-signature`; PR incremental direcionada a `feat/v01-signature-fleet-genesis`. Main permanece na base inicial `555fa6bd6c2d9511f91d9e1e367ab98159531d15`.

A branch, o commit, a PR #1, `docs/VALIDATION.md`, `docs/evidence/`, os scripts de medição e o teste original da V0.1 permanecem preservados. A V0.2 escreve evidências somente em `docs/v02/evidence/`. Sem reescrita do histórico, merge ou Pages.

## Arquitetura e componentes reutilizáveis

| Camada | Local | Contrato |
|---|---|---|
| Perfil profissional | `assets/js/data/profile.js` | Identidade, trajetória, nome do vCard; sem telefone |
| Canais e aprovações | `assets/js/data/contacts.js` | Precisão do número, divulgação e ativação são decisões independentes; payload pendente nulo |
| Tema e publicação | `assets/js/data/publication.js` | Tokens, versão, subdiretório, noindex e URL permanente ainda nula |
| Ativos fotográficos | `assets/js/data/media.js` | 28 slots independentes, dimensões, enquadramento e aprovação |
| Atividades | `assets/js/data/missions.js` | Dez missões, contexto, segmento/necessidade inicial e quatro aplicações |
| Catálogo | `assets/js/catalog.js` | Sete famílias preservadas, vistas e campos técnicos reservados |
| Qualificação | `assets/js/data/qualification.js` e `assets/js/fleet.js` | Quatro perguntas existentes, validação e resumo; extensão futura declarada sem perguntas avançadas |
| Mídia e compartilhamento | `assets/js/media.js`, `assets/js/share.js` | Picture responsivo e placeholders; vCard, cópia, fallback, share e HTTPS |
| Componentes | `src/components/` | Hero, autoridade, Mission, Fleet, Garage, Conversion, consultoria, Share, central e assinatura OT |
| Estado local | `assets/js/app.js` | Respostas, atividade/modelo de origem, vista selecionada e diálogos; sem persistência |
| Montagem | `scripts/build.mjs` | HTML estático, validação de números pendentes e ativos aprovados; saída em `site/` |

`config.js` funciona como ponto de compatibilidade para imports, sem concentrar todas as responsabilidades. Não há framework, dependência de execução, backend, painel, conta ou autenticação. Os componentes podem receber outro perfil, marca, catálogo e atividades por configuração e revisão editorial.

## Evolução de experiência

1. **Hero European Signature:** composição editorial para hero automotivo e retrato independentes. Texto e identidade precedem a mídia no mobile. CTA principal descobre soluções.
2. **Autoridade:** indicadores históricos 25+/8/4, empresa e unidade, com confirmação final do perfil pendente. Nenhum novo dado profissional.
3. **Smart Mission:** dez atividades com encaminhamento ao Fleet. Missões sem segmento único não selecionam um segmento arbitrário. A necessidade é pré-preenchida e pode ser revisada.
4. **Smart Fleet:** preserva quatro etapas, voltar, editar, reiniciar e copiar. O resumo inclui a atividade de origem e o modelo de interesse quando escolhidos. Retirar contexto conserva respostas; reiniciar limpa ambos. Carga, volume, passageiros, quilometragem e necessidade operacional são apenas pontos de extensão futuros.
5. **Smart Garage:** sete famílias, filtros, seleção, três vistas por modelo e dimensões/capacidade/ficha em divulgação progressiva. CTA local pode abrir revisão ou levar o modelo ao diagnóstico. A troca de família reinicia a vista exterior, evitando associação de foto com outro modelo.
6. **Smart Conversion:** refrigerado, oficina móvel, comércio móvel e aplicações especiais como análise de necessidades. A origem “Aplicação em análise” acompanha o diagnóstico e a central. Sem oferta, parceiro ou homologação afirmados.
7. **Consultoria:** entender, avaliar e acompanhar; sem promessa de resultado ou prazo não autorizado.
8. **Smart Share:** vCard sem números pendentes, compartilhamento nativo e alternativas de cópia. Sem URL presumida, QR definitivo ou exportador comercial ativo.
9. **Central:** herda o contexto e, quando completo, o resumo do diagnóstico. Abertura de WhatsApp continua bloqueada.
10. **Conversão OT:** módulo e canal independentes do funil automotivo. Continua sujeito à aprovação do profissional e sem envio externo.

## Contratos de comportamento

| Componente | Estados e teclado | Mobile e movimento | Risco tratado |
|---|---|---|---|
| Navegação | Links nativos, details/summary, Escape e fechamento ao escolher | Menu nativo em telas pequenas; sem animação obrigatória | Nenhum item essencial depende de hover |
| Missão/aplicação | Links com nome explícito, contexto selecionado e confirmação textual | Dez opções permanecem disponíveis em ordem de leitura | Atividade não equivale a disponibilidade |
| Fleet | Radios nativos, erro associado, progresso atual, foco na pergunta/resumo | Painel em coluna única, ações quebram linha | Nada enviado ou persistido automaticamente |
| Garage | Botões com aria-pressed e grupos nomeados; anúncio da seleção | Lista de modelos em duas colunas, vistas com alvos de 44 px | Família, vista e mensagem permanecem coerentes |
| Mídia | Placeholder identificado ou picture com alt aprovado | Aspect ratio e dimensões reservados; fit/foco por slot | Imagem pendente não é publicada como fotografia real |
| Ficha técnica | Details/summary nativo com avisos de validação | Conteúdo secundário em bloco aberto sob seleção | Sem dados técnicos fabricados |
| Diálogos | Modal nativo, Escape, foco devolvido ao acionador | Altura limitada à viewport; rolagem interna | Nenhum aplicativo externo durante testes |
| Compartilhar | Clique explícito, cancelamento respeitado, cópia manual quando negada | Menu do dispositivo apenas por ação humana | URL permanente e QR não presumidos |

A paleta e Manrope local/OFL foram preservadas. Refinamentos: faixas editoriais mais compactas, hero com duas mídias, galeria preparada e contraste das legendas numéricas corrigido em fundo claro. As microinterações ficam em feedback de botões/seleção, com `prefers-reduced-motion` respeitado.

## Contatos e limites da remoção

A direção informou confirmação do número comercial em 04/12/2026. Essa confirmação foi registrada como estado e data, sem incluir o número nos ativos gerados. Tanto o canal automotivo quanto o canal OT têm `whatsapp: null`, divulgação e ativação desautorizadas nesta versão.

O build recusa número configurado sem autorização de divulgação. A interface exige autorização de ativação e divulgação, e, para o canal automotivo, confirmação do número e do perfil. O módulo OT tem aprovação própria adicional. A confirmação isolada de precisão não libera canal nem vCard com telefone.

**Limite:** a correção se aplica ao payload atual `site/`. O número continua presente no histórico público, em arquivos/evidências anteriores preservados e na branch V0.1. Não foi alegada eliminação retroativa nem foram apagados registros. Qualquer saneamento histórico dependeria de autorização expressa, fora desta missão.

## Benchmark e fontes

As diretrizes consolidadas no briefing — atividade empresarial, missão operacional, organização premium, continuidade da jornada e modularidade — foram traduzidas em arquitetura própria. Os 26 relatórios completos não foram anexados nesta missão; não se alega auditoria individual ou comprovação de suas funcionalidades. Não foram repetidas as 26 pesquisas, copiados materiais de montadoras ou publicados novos dados de desempenho.

Mantidos os links oficiais brasileiros do catálogo documentados na V0.1, com a data de verificação anterior. Nenhuma nova especificação, preço, estoque ou disponibilidade foi inferida. “Executiva” continua referência histórica não confirmada no detalhe do Minibus.

## Próxima etapa

Homologar estrutura, conteúdo e enquadramentos; selecionar e autorizar fotografias; gerar variantes locais; configurar somente slots aprovados; repetir as medições com as imagens definitivas. Contatos, módulo OT, URL permanente, QR e publicação dependem de aprovações próprias. Nenhum componente avançado do roadmap foi ativado.
