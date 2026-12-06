import {label} from './ui.js';
import {mediaMarkup} from './media.js';
import {mediaSlots,renderableAsset} from '../../assets/js/data/media.js';
export function deliveries(){
 const ids=['01','02','03','04'].filter(id=>renderableAsset(mediaSlots['delivery.'+id]?.asset));
 return `<section id="entregas" class="deliveries-section"><div class="wrap section-pad">${label('RZ','RELAÇÕES QUE MOVEM')}<div class="section-heading"><h2>Negócios reais.<br><span class="muted">Relacionamentos reais.</span></h2><p>Da conversa à entrega. Registros que fazem parte da trajetória profissional do Rodrigo.</p></div>${ids.length?`<p class="delivery-navigation small">Explore os registros. No celular, deslize ou use as setas do teclado.</p><div class="delivery-gallery" role="region" aria-label="Registros de entregas, role horizontalmente no celular" tabindex="0">${ids.map(id=>`<article>${mediaMarkup('delivery.'+id)}<p class="delivery-caption"><span>ENTREGA ${id}</span><span>ACERVO</span></p></article>`).join('')}</div>${ids.some(id=>mediaSlots['delivery.'+id].asset?.sourceNote)?'<p class="delivery-note small">Registros de acervo com tratamento de privacidade nesta prévia.</p>':''}`:'<p class="small">Novos registros de entregas serão apresentados após conferência do acervo.</p>'}</div></section>`;
}
