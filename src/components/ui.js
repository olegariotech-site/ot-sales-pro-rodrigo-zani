export const esc=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export const arrow='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>';
export const label=(number,text)=>`<p class="section-label"><span>${number}</span> ${text}</p>`;
export const button=(text,attrs='',kind='primary')=>`<button class="button ${kind}" ${attrs}>${text}${arrow}</button>`;
