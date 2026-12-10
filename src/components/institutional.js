import {authorizedManualWhatsApp, channels} from '../../assets/js/data/contacts.js';
import {profile} from '../../assets/js/data/profile.js';
import {sessionMarkers, noticePolicy} from '../../assets/js/consent.js';
import {brandMarkup} from './branding.js';
import {smartConnect} from './connect.js';
import {esc} from './ui.js';

const serviceLink = () => authorizedManualWhatsApp()
  ? `<a class="button primary" href="${esc(channels.automotive.url)}" target="_blank" rel="noopener noreferrer">Falar pelo WhatsApp <span class="sr-only">(nova aba)</span></a>`
  : '<a class="button primary" href="/#atendimento">Ver atendimento</a>';

export function privacyNoticeMarkup() {
  return `<aside id="privacy-notice" class="privacy-notice" role="region" aria-labelledby="privacy-notice-title" hidden>
  <h2 id="privacy-notice-title"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6z"/><path d="m8 12 3 3 5-5"/></svg> Sua privacidade é importante</h2>
  <p>Utilizamos armazenamento funcional para melhorar sua experiência de navegação. Não utilizamos cookies de publicidade ou rastreamento.</p>
  <nav aria-label="Políticas de privacidade"><a href="/privacidade/">Privacidade</a><a href="/cookies/">Cookies</a></nav>
  <div class="privacy-notice-actions"><a href="/preferencias/">Preferências</a><button id="privacy-notice-dismiss" type="button">Entendi</button></div>
</aside>`;
}

export const institutionalPages = [
  {
    path: '/privacidade/',
    title: 'Política de privacidade',
    label: 'Privacidade',
    description: 'Como o site de Rodrigo Zani funciona e como solicitar informações sobre seus dados.',
    content: () => `
      <section><h2>Navegação e diagnóstico</h2>
      <p>O site apresenta serviços de consultoria automotiva e permite explorar veículos e aplicações. As escolhas no Smart Fleet ficam na memória da página enquanto ela está aberta. O site não envia as respostas a um servidor de diagnóstico nem às plataformas de medição.</p>
      <p>A hospedagem GitHub Pages registra o endereço IP das visitas para fins de segurança. Consulte a <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">declaração de privacidade do GitHub</a> para informações sobre o tratamento pelo provedor.</p></section>
      <section><h2>Atendimento e serviços externos</h2>
      <p>Se você escolher conversar pelo WhatsApp, o link pode incluir um texto preparado a partir das escolhas que você fez na página. Os botões de preparação mostram uma revisão no site. O atalho flutuante abre a conversa diretamente com o texto preenchido. O WhatsApp recebe esse texto ao abrir o link, e você decide se envia a mensagem ao contato.</p>
      <p>WhatsApp e redes sociais seguem suas próprias políticas quando você os acessa. Você também pode copiar o endereço do perfil ou baixar o cartão de contato para usar no seu dispositivo.</p></section>
      <section><h2>Seus direitos</h2>
      <p>Você pode solicitar confirmação de tratamento, acesso ou correção dos dados, informações sobre compartilhamento, portabilidade e, quando aplicável, anonimização, bloqueio ou exclusão. Também pode solicitar informações sobre as consequências de recusar consentimento, revogá-lo e apresentar petição à ANPD nos termos da LGPD.</p>
      <p>Rodrigo Zani é o responsável pelo atendimento das solicitações de privacidade relativas a este site. Para exercer seus direitos ou solicitar informações sobre finalidade, base legal, retenção e compartilhamento de dados no atendimento, escreva para <a href="mailto:rodrigo.zani77@gmail.com">rodrigo.zani77@gmail.com</a>.</p>
      <p>O WhatsApp divulgado no site destina-se exclusivamente ao atendimento comercial. As solicitações de privacidade são recebidas pelo e-mail acima. Evite incluir documentos ou informações sensíveis no primeiro contato.</p></section>
      <p>Veja também a <a href="/cookies/">política de cookies e armazenamento local</a>.</p>`,
  },
  {
    path: '/cookies/',
    title: 'Política de cookies',
    label: 'Cookies',
    description: 'Quais dados funcionais ficam no navegador durante a visita ao site de Rodrigo Zani.',
    content: () => `
      <p>O site não grava cookies próprios. Duas marcações funcionais da aba usam o armazenamento de sessão do navegador (<code>sessionStorage</code>).</p>
      <dl class="institutional-list">
        <div><dt><code>${sessionMarkers.intro}</code></dt><dd>Indica que a abertura RZ já foi exibida.</dd></div>
        <div><dt><code>${sessionMarkers.experience}</code></dt><dd>Indica que os contadores de experiência já animaram.</dd></div>
      </dl>
      <p>As marcações guardam apenas o valor <code>1</code>, permanecem ao atualizar a página e normalmente são descartadas ao encerrar a sessão da aba. Você pode limpar os dados do site nas configurações do navegador.</p>
      <p>Ao clicar em Entendi no aviso de privacidade, o site grava somente o valor <code>1</code> na chave <code>${noticePolicy.storageKey}</code> do armazenamento local (<code>localStorage</code>). A ciência permanece até a limpeza dos dados do site, remoção pelo navegador ou mudança de versão do aviso. Não identifica o visitante nem representa consentimento para rastreamento. Se o armazenamento estiver indisponível, o aviso pode voltar em outra visita.</p>
      <p>As categorias de Analytics e marketing estão desativadas. O site não grava escolhas de consentimento nesta versão. Serviços externos acessados por links podem aplicar suas próprias políticas de cookies.</p>
      <p><a href="/preferencias/">Consultar preferências de privacidade</a></p>`,
  },
  {
    path: '/termos/',
    title: 'Termos de uso',
    label: 'Termos de uso',
    description: 'Condições de uso do catálogo e do atendimento comercial de Rodrigo Zani.',
    content: () => `
      <section><h2>Informações comerciais</h2>
      <p>O catálogo e o Smart Fleet ajudam a iniciar uma conversa sobre utilitários e frotas. O diagnóstico é orientativo. Confirme versões, especificações, disponibilidade, prazos, preços e condições comerciais no atendimento e na proposta correspondente.</p></section>
      <section><h2>Uso do site</h2>
      <p>Use a página para conhecer o perfil, consultar o catálogo ou entrar em contato. Utilize os links de compartilhamento para indicar este endereço. O site permite revisar uma mensagem antes de abrir a conversa no WhatsApp.</p></section>
      <section><h2>Atendimento</h2><div class="actions">${serviceLink()}</div></section>`,
  },
  {
    path: '/preferencias/',
    title: 'Preferências de privacidade',
    label: 'Preferências de privacidade',
    description: 'Veja as categorias de armazenamento do site e revise suas preferências quando disponíveis.',
    content: () => `
      <p>O armazenamento funcional mantém a abertura e os contadores por sessão da aba. A ciência do aviso de privacidade pode ser lembrada no armazenamento local. Analytics e marketing estão desativados nesta versão.</p>
      <fieldset id="preference-controls" class="institutional-preferences">
        <legend>Categorias de privacidade</legend>
        <p><strong>Funcional</strong><br><span>Abertura e contadores. Veja a <a href="/cookies/">política de cookies</a> para saber como limpar os dados do site.</span></p>
        <label><input type="checkbox" data-category="analytics" disabled> Analytics <span>Desativado</span></label>
        <label><input type="checkbox" data-category="marketing" disabled> Marketing <span>Desativado</span></label>
      </fieldset>
      <div class="actions">
        <button class="button primary" id="save-preferences" type="button" hidden>Salvar preferências</button>
        <button class="button outline" id="reset-preferences" type="button" hidden>Revogar escolhas</button>
      </div>
      <p id="preference-status" role="status" tabindex="-1"></p>
      <p><a href="/privacidade/">Ler a política de privacidade</a></p>`,
  },
  {
    path: '/404.html',
    title: 'Página não encontrada',
    description: 'Volte ao início ou fale com Rodrigo Zani.',
    content: () => `
      <p>O endereço pode ter mudado ou estar incompleto.</p>
      <div class="actions"><a class="button outline" href="/">Voltar ao início</a>${serviceLink()}</div>`,
  },
];

export function institutionalFooter({home = false, currentPath} = {}) {
  const links = institutionalPages.filter(page => page.label).map(page => {
    const current = page.path === currentPath ? ' aria-current="page"' : '';
    return `<a href="${page.path}"${current}>${page.label}</a>`;
  }).join('');
  return `<footer class="footer institutional-footer">
    <div class="wrap professional-footer">
      <a href="${home ? '#inicio' : '/'}" class="footer-brand" aria-label="${esc(profile.name)}, início">${brandMarkup({footer:true,assetBase:home ? './' : '/'})}</a>
      <p>${esc(profile.role)}<br><span>${esc(profile.specialty)}</span></p>
      ${smartConnect({footer:home})}
    </div>
    <div class="wrap footer-bottom">
      <a id="ot-brand-credit" class="ot-brand-credit" href="https://olegariotech.com.br/" target="_blank" rel="noopener noreferrer" aria-label="Olegario Tech, desenvolvimento do site (nova aba)"><img src="${home ? './' : '/'}assets/images/ui/olegario-tech-monograma-ot.webp" width="36" height="36" alt="" loading="lazy" decoding="async"><span><small>Desenvolvido por</small><strong>Olegario Tech</strong></span></a>
      <nav class="institutional-links" aria-label="Informações institucionais">${links}</nav>
    </div>
  </footer>`;
}

export function institutionalBody(page) {
  return `<body class="institutional-page">
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    ${privacyNoticeMarkup()}
    <header class="institutional-header"><div class="wrap">
      <a href="/" aria-label="${esc(profile.name)}, início">${brandMarkup({assetBase:'/'})}</a>
      <a href="/#atendimento">Atendimento</a>
    </div></header>
    <main class="wrap institutional-content" id="conteudo" tabindex="-1">
      ${page.path === '/404.html' ? '<p class="error-code">Erro 404</p>' : ''}
      <h1>${esc(page.title)}</h1>
      ${page.content()}
    </main>
    ${institutionalFooter({currentPath:page.path})}
    <script type="module" src="/assets/js/privacy-notice.js"></script>
    ${page.path === '/preferencias/' ? '<script type="module" src="/assets/js/privacy-preferences.js"></script>' : ''}
  </body>`;
}
