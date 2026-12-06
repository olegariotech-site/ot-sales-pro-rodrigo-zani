# OT SALES PRO — Signature Fleet | Rodrigo Zani

**V0.3.0 — Cinematic Signature Experience.** Evolução incremental da V0.2.11, preparada para revisão em PR draft. Sem merge ou publicação nesta missão.

Base fonte: `5f56128b73e801cc6498e74841531e1923c46266`. Base publicada/rollback: `8f475c761f7efe760803ce7d1cbb2d4b21985532`. A URL estável continua https://olegariotech-site.github.io/ot-sales-pro-rodrigo-zani/ até autorização específica de publicação.

## Alterações desta versão

- Contadores 0→25+, 0→16 e 0→16 acionados quando a seção fica visível, uma vez por sessão da aba. Valores finais estáticos para leitores de tela, sem JavaScript e com movimento reduzido.
- Legendas da fotografia Hero reorganizadas no mobile em duas linhas alinhadas à largura do quadro. Composição desktop preservada.
- WhatsApp flutuante global com símbolo local já utilizado, alvo de 56px e safe areas; texto contextual acompanha o diagnóstico, com clique manual e sem envio automático. Sem JavaScript permanece o endereço direto autorizado.
- Oferta comercial OT removida da página do Rodrigo. Logotipo institucional, crédito de desenvolvimento e privacidade mantidos; configuração histórica do canal OT não é ativada.
- Abertura RZ de 1,6s com luz e quatro partículas CSS, encerramento automático e retorno ao conteúdo, sem botão de apresentação. Escape permanece disponível por teclado. Sem vídeo, canvas, nova biblioteca ou requisição externa. Bypass em movimento reduzido, dispositivos limitados e links diretos de seção.

`assets/js/signature.js` usa somente duas marcações de sessão (abertura e contadores), sem dados pessoais ou respostas. Sem armazenamento disponível, a experiência continua funcional, mas pode repetir ao recarregar. O diagnóstico permanece apenas em memória. A política de privacidade informa essas marcações funcionais.

## Arquitetura preservada

Dados profissionais/contato/publicação em `assets/js/data/`; catálogo e ficha técnica dinâmica; motor de qualificação; componentes em `src/components/`; pipeline com lista explícita em `config/public-files.json`. HTML/CSS/ESM, Manrope local, sem backend ou dependências novas. O módulo de abertura tem fallback estático e não desbloqueia mídias.

Preservados a fotografia principal, retratos, quatro entregas, as 21 associações do Garage, aplicações, capa e OG existentes na base. Os dois originais de interiores incorretos continuam excluídos; as associações oficiais substitutas seguem o inventário anterior. Nenhuma autorização de imagem foi ampliada nesta missão. As declarações e ressalvas de licenciamento em `config/photography.json` e `config/branding-social.json` permanecem intactas; a declaração da direção não é reclassificada como licença formal da Renault.

Facebook, Instagram e LinkedIn continuam em nova aba com `noopener noreferrer`. WhatsApp e vCard usam o telefone aprovado. Threads segue pendente. Share copia a URL pública configurada; não publica arquivos. A assinatura institucional OT tem destino próprio, sem oferta de aquisição ou mensagem ao seu canal.

## Executar e homologar

Node 22.19+ e Python 3/Pillow para gerar variantes (ambiente de validação: Node24 e Chromium158/Linux).

```sh
npm ci
npm run build
npm test
npm run measure:release
npm start
```

Abra http://127.0.0.1:4173/ot-sales-pro-rodrigo-zani/ . Teste a primeira visita em aba nova; recarregue na mesma aba para conferir a ausência de repetição. Feche a aba para encerrar a sessão. Para inspecionar efeitos e acessibilidade isoladamente: `npm run test:signature`.

Os testes de saída cancelam a navegação antes de abrir perfis, aplicativos ou conversas. Nenhuma mensagem real é enviada. A suíte valida o build candidato, incluindo fotografias, em larguras de 320 a1440px e movimento normal/reduzido. Evidências e relatórios novos ficam fora do Git em `../v030-evidence/`; resultados de versões anteriores permanecem históricos. O Edge conectado não acessou o loopback do ambiente (`net::ERR_CONNECTION_REFUSED`); os testes locais usam Playwright, autorizado pelo escopo da missão. Não substitui conferência física em Windows/Android/iOS.

## Publicação e governança

Somente após revisão independente e autorização específica de merge/publicação. Não alterar domínio, DNS, Pages, Analytics ou pixels. Manter `noindex,nofollow`, que não controla acesso. O build não copia o repositório, configurações privadas ou evidências. Os 35 originais e as cópias existentes são preservados por hash; sua exposição histórica no repositório público e a regularização de direitos seguem as ressalvas da base.

Metas: Performance ≥95, Acessibilidade100, Boas práticas100; medir LCP, CLS e TBT sem ignorar a primeira abertura. Resultados efetivamente obtidos constam no relatório da entrega, separadamente da versão estável. Não usar parâmetros de URL, estado preparado ou detecção de Lighthouse para suprimir efeitos na medição.
