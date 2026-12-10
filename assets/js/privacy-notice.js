import {noticePolicy} from './consent.js';

export function installPrivacyNotice() {
  const notice = document.querySelector('#privacy-notice');
  const dismiss = document.querySelector('#privacy-notice-dismiss');
  if (!notice || !dismiss) return;
  const intro = document.querySelector('#signature-intro');
  let dismissedHere = false;
  const acknowledged = () => {
    try { return localStorage.getItem(noticePolicy.storageKey) === '1'; }
    catch { return false; }
  };
  const sync = () => {
    const hide = dismissedHere || acknowledged() || Boolean(intro?.open);
    const hadFocus = notice.contains(document.activeElement);
    notice.hidden = hide;
    if (hide && hadFocus) document.querySelector('#conteudo')?.focus({preventScroll:true});
  };
  dismiss.addEventListener('click', () => {
    try { localStorage.setItem(noticePolicy.storageKey, '1'); }
    catch { dismissedHere = true; }
    if (!acknowledged()) dismissedHere = true;
    sync();
  });
  intro?.addEventListener('close', sync);
  window.addEventListener('pageshow', sync);
  window.addEventListener('storage', event => {
    if (event.key === noticePolicy.storageKey || event.key === null) sync();
  });
  sync();
}

// Institutional pages have no app.js; the home initializes after installSignature().
if (typeof document !== 'undefined' && document.body?.classList.contains('institutional-page')) installPrivacyNotice();
