# Integração futura com Google

A V0.4 entrega a central de preferências, o contrato de consentimento e a configuração de URLs e indexação. O build não inclui contêiner, IDs, chamadas de coleta, `dataLayer`, pixels ou bibliotecas Google. A CSP atual mantém `connect-src 'none'`. A ativação exige uma revisão própria e autorização expressa da OT.

## Integração com GA4, GTM e Ads

1. Usar Consent Mode V2 no modo básico. Manter um estado local negado para `analytics_storage`, `ad_storage`, `ad_user_data` e `ad_personalization`. Condicionar o carregamento do GTM ao consentimento de uma finalidade habilitada. Sem consentimento, não carregar tags, nem enviar pings ou enfileirar eventos para envio posterior.
2. Derivar o estado de cada finalidade de `effectiveChoices` em `assets/js/consent.js`. Separar o consentimento estatístico do publicitário. A aprovação de marketing só deve habilitar os campos publicitários correspondentes às finalidades explicadas e autorizadas. Manter personalização negada se não fizer parte do escopo. Preparar no mesmo release os textos, a versão do registro, a validade acordada, a opção de recusar e a revisão pelo rodapé.
3. Implementar o adaptador de medição como módulo dedicado. Cada emissão deve consultar a escolha efetiva e aceitar apenas nomes e parâmetros do contrato abaixo. Configurar o GTM para bloqueio por finalidade, revisar disparos automáticos do GA4 e habilitar somente conversões Ads aprovadas. A primeira revisão também deve testar a revogação na mesma aba e entre abas, parar o adaptador, remover armazenamento opcional sob controle do site e recarregar a página sem tags quando necessário.
4. Antes da ativação, revisar com OT e Rodrigo os dados técnicos do provedor, retenção, transferências, destinatários, parâmetros automáticos e escopo da CSP. Se forem autorizadas novas origens, validar uma lista mínima por diretiva. Testar primeiro com configuração isolada e dados sintéticos. Conservar o artefato V0.4 como rollback sem coleta.

Referências: [Consent Mode V2 para web](https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic) e [modo básico](https://developers.google.com/tag-platform/security/concepts/consent-mode).

## Contrato de eventos

| Evento | Quando emitir | Únicos parâmetros opcionais previstos |
| --- | --- | --- |
| `click_whatsapp` | Clique explícito que abre o WhatsApp | `placement` com enum aprovado, como `floating`, `dialog` ou `institutional` |
| `smart_fleet_concluido` | Primeira transição bem-sucedida ao resultado no fluxo atual. Uma vez por execução do diagnóstico | Nenhum |
| `share_profile` | Cópia confirmada ou resolução bem-sucedida do compartilhamento nativo, se futuramente habilitado | `method=copy\|native` |
| `download_vcard` | Acionamento explícito do download local | Nenhum |
| `click_social` | Clique explícito em perfil aprovado | `channel=linkedin\|instagram\|facebook` |
| `click_contact` | Ação explícita de preparar atendimento, antes de abrir canal externo | `placement` com enum aprovado, como `header\|hero\|footer\|fleet\|catalog\|contact` |

Usar os pontos de interação já existentes em `assets/js/app.js`. Para páginas estáticas, a instrumentação futura precisa ser integrada ao adaptador sob o mesmo gate. Associar `click_whatsapp` à abertura do canal e `click_contact` à preparação, sem registrar duas conversões para uma mesma ação. Se a cópia resultar em seleção manual do texto, o site não tem confirmação de que a cópia aconteceu.

O contrato exclui respostas e resultados do Smart Fleet, texto de mensagens, telefone, e-mail, nome do visitante, placa, conteúdo do vCard, URLs externas completas, query strings, fragmentos e texto livre. Desabilitar coleta automática de cliques de saída e outras superfícies que possam transferir esses dados. Nenhum evento é implementado ou emitido na V0.4.

## Search Console e indexação

A verificação futura do domínio pode usar DNS em uma mudança autorizada. A propriedade Search Console não depende de GA4/GTM. Na V0.4 o DNS e a hospedagem continuam como estavam e nenhuma propriedade, sitemap ou URL foi enviada ao Google.

Com aprovação específica, mudar `publication.indexable` em `assets/js/data/publication.js`, gerar o build, conferir as URLs canônicas e as diretivas, publicar pela rotina existente e só então enviar o sitemap aprovado. A página 404 e a central de preferências mantêm `noindex`. A prévia local permanece `noindex`. O arquivo `robots.txt` permite a leitura dessa meta e anuncia o sitemap somente após a mudança explícita.

Referência: [Google Search Central sobre noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing).
