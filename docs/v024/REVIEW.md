# V0.2.4 — Smart Connect & Commercial Identity

Base e rollback: `1ba2e78353cf7ec35f0cf647849625130f0da718`. Evolução incremental na branch `feat/v02-european-signature`, mesma PR #2 draft. Design, marca RZ, Hero, catálogo, ficha dinâmica, variantes e arquitetura dos dois funis preservados. Sem novos serviços ou dependências.

## Canais e identidade comercial

`assets/js/data/contacts.js` centraliza quatro estados independentes. WhatsApp utiliza o mesmo objeto canônico do atendimento automotivo. A identificação não concede nenhuma das outras permissões.

| Canal | Identificação | Homologação | Divulgação | Ativação |
| --- | --- | --- | --- | --- |
| WhatsApp | Identificado pela direção | Pendente | Não autorizada | Desativada |
| LinkedIn | Identificado pela direção | Pendente | Não autorizada | Desativada |
| Instagram | Identificado pela direção | Pendente | Não autorizada | Desativada |
| Facebook | Identificado pela direção | Pendente | Não autorizada | Desativada |
| Threads | Candidato em conferência | Pendente | Não autorizada | Desativada |

Os endereços informados pela direção não foram acessados nem validados como propriedade de Rodrigo nesta missão. A validação automatizada é apenas sintática, sem rede. São mantidos exclusivamente no arquivo privado ignorado `.local-review/connect-candidates.json` e no pacote local controlado. O template público tem valores nulos. O domínio pretendido acompanha esse registro privado como não registrado, não aprovado e baseado em consulta de disponibilidade informada pela OT em 05/12/2026; não houve nova consulta, registro, DNS ou ativação de HTTPS.

`prepareConnect` lê candidatos somente no build local. O build público e os novos arquivos desta revisão não contêm seus endereços nem o domínio pretendido. A lista explícita de 19 arquivos centrais continua em `config/public-files.json`; nenhum diretório de imagens é copiado indiscriminadamente. `publication.publicUrl` permanece nula, `publicUrlApproved:false` e `demo:true`.

## Experiência preparada

- Central e rodapé profissional: ícones SVG locais e controles nativos de expansão mostram autorizações; links de perfil não são ativados. LinkedIn precede as redes de relacionamento; Threads permanece opcional e só é mostrado no build local enquanto candidato.
- WhatsApp prioritário prepara o resumo do diagnóstico em diálogo local; botão do rodapé preserva o mesmo contexto. Não há href de envio, aplicativo externo ou transmissão automática. O funil OT mantém mensagem própria e gates separados.
- vCard demonstrativo baixa sem telefone ou endereço definitivo. Smart Share mostra/copia somente texto; não abre o menu nativo no modo de demonstração. Capa social permanece ilustração conceitual local, sem validação em plataformas reais.
- Guarda de navegação no modo demo bloqueia saídas externas, inclusive fontes oficiais na ficha técnica. Permite âncoras internas, páginas sob a base local e somente os dois HTMLs previstos na mesma pasta offline. CSP impede conexões no pacote.

## Pacote de apresentação local

`scripts/package-demo.mjs` transforma o build de revisão em dois HTMLs autocontidos. Imagens responsivas otimizadas, Manrope e CSS são incorporados. Módulos JavaScript usam import maps nativos com caminhos de um conjunto fechado de arquivos; nenhum compilador, dependência ou servidor foi acrescentado. O mapa de imagens dinâmicas preserva os sete modelos, as 16 vistas disponíveis e as cinco reservadas. Originais não são regravados nem distribuídos como arquivos avulsos.

Entrada: **10.556.220 bytes**, 14 módulos e 79 recursos visuais referenciados pelo empacotador, incluindo ícones e variantes; a fonte é incorporada separadamente. O objetivo desse HTML é funcionamento offline no notebook; seu tamanho não representa o payload de rede da página servida nem foi usado para declarar o Lighthouse Mobile.

Conteúdo entregue privadamente:

| Arquivo | Uso |
| --- | --- |
| `ABRIR_DEMO.html` | Experiência offline principal |
| `CAPA_E_COMPARTILHAMENTO.html` | Capa e três cards conceituais, com retorno à demo |
| `LEIA-ME.txt` | Extração e abertura em Chrome/Edge atualizado, sem instalar ferramentas |
| `ROTEIRO_COMERCIAL.md` | Apresentação em 5–7 minutos |
| `CHECKLIST_RODRIGO.md` | Dados, identidade, direitos, consentimentos, canais e aprovações |
| `CANAIS_E_AUTORIZACOES.csv` | Endereços candidatos e quatro estados, para revisão controlada |
| `CONFIGURACAO_LOCAL.json` | Registro privado centralizado para reconstrução autorizada |
| `MANIFESTO_DEMO.json` | HEAD de origem, hash do HTML e restrições |

Extraia todo o ZIP, abra `ABRIR_DEMO.html` no Chrome/Edge atualizado e mantenha os dois HTMLs na mesma pasta. Não exige internet, Node, Python ou extensões no notebook. Feche as abas para encerrar. A configuração, a capa, as capturas e os arquivos com fotos não integram o Git público.

## Evidências e validação afetada

Execução: `npm run build:review`, `npm run build`, `npm run package:demo`, `npm run test:connect` e uma rodada de `npm run measure:photography`.

**173 verificações aprovadas**, detalhadas em [acceptance.json](acceptance.json):

- 35 hashes SHA-256 intactos e inventários originais separados; nenhuma edição nos originais ou evidências anteriores.
- Estados independentes dos cinco canais, fixtures somente em memória, configuração real fechada e endereços/domínio ausentes em todo o payload público.
- 320/390/768/1024/1440px: zero overflow indevido, zero violações axe, inspeção por teclado e estados abertos/fechados.
- Arquivo `file://` funcional: diagnóstico e WhatsApp contextual, funil OT independente, download vCard, Smart Share sem abertura nativa, capa com retorno, menu mobile, todas as 21 vistas e ficha técnica dos sete modelos. Exatamente cinco vistas reservadas.
- Zero erros JavaScript, tentativas de transmissão externa ou pop-ups observados. Interceptação de rede e instrumentação de APIs nativas impedem chamadas reais nos testes.

As 133 verificações V0.2.3 e relatórios anteriores permanecem preservados; não foram repetidos integralmente. Uma asserção histórica de compartilhamento em `tests/v02.mjs` foi atualizada para exigir **zero** uso do menu nativo enquanto não existe publicação autorizada; esse comportamento foi verificado no novo teste.

Capturas reais em 390 e 1440px: página, Smart Connect expandido, rodapé e execução offline. Entregues de forma privada com os relatórios completos Lighthouse, fora do Git.

## Performance medida

Uma rodada Lighthouse 13.6.0, Chromium158/Linux, **build servido localmente com fotografias e marca**, mobile412×823/DPR1,75, CPU4× e simulação de rede móvel. Resultado completo em [lighthouse-summary.json](lighthouse-summary.json).

| Métrica | Meta | Medido V0.2.4 | Referência V0.2.3 |
| --- | --- | --- | --- |
| Performance | ≥95 | **97** | 98 |
| Accessibility | 100 | **100** | 100 |
| Best Practices | 100 | **100** | 100 |
| LCP | ≤2.500ms | **2.487,32ms** | 2,40s |
| CLS | ≤0,1 | **0** | 0 |
| TBT | — | **0ms** | 0ms |

Metas atendidas nesta execução. O LCP ficou somente 12,68ms abaixo do limite: margem estreita, sem promessa de repetição em outros equipamentos ou produção. Não foram feitas rodadas redundantes para buscar uma pontuação melhor. O HTML offline autocontido foi validado funcionalmente via `file://`; não recebeu nem herda o resultado Lighthouse da versão servida.

O navegador conectado retornou `ERR_CONNECTION_REFUSED` ao loopback; testes e capturas usaram Chromium local. Não houve teste físico no notebook da direção, em celular, Safari/iOS, nem envio/consulta às plataformas sociais. Conferência prévia no Chrome/Edge do notebook integra o checklist.

## Pendências e parecer

1. Confirmar dados profissionais, identidade RZ, aparência/retrato e capa com auxílio de IA, sem caráter documental.
2. Confirmar titularidade de cada canal e registrar homologação, divulgação e ativação separadamente; Threads segue candidato. Todos continuam inativos.
3. Regularizar direitos das fotos Renault/Grupo Sinal, divulgação das pessoas e tratamento aprovado da placa da entrega 02; preservar cinco vistas bloqueadas.
4. Resolver a **exposição já existente dos 35 originais no repositório e histórico públicos**. A exclusão do build não restringe esse acesso. Nenhum arquivo foi removido nem histórico reescrito.
5. Endereço definitivo, registro do domínio, OG, QR, publicação, módulo OT e ativação comercial exigem missões/autorizações futuras. A mera indicação de domínio não preenche a URL aprovada.
6. Conferir fisicamente o pacote no notebook antes da apresentação.

**GO técnico para apresentação local controlada. NO-GO para publicação, divulgação dos ativos ou ativação comercial.** PR #2 continua draft; main/Pages preservados, sem merge, deploy, trackers ou V0.3.
