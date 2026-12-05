import {esc} from './html.js';
const arrow='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>';
// One renderer for the initial build and every model/filter selection.
export function technicalMarkup(model){
 const t=model.technical;
 const dimensions=t.approved&&t.dimensions?t.dimensions:'Aguardando validação brasileira.';
 const capacity=t.approved&&t.capacity?t.capacity:'Aguardando validação por versão.';
 return `<details class="technical" data-technical-model="${esc(model.id)}"><summary>Dimensões, capacidade e ficha técnica ${arrow}</summary><p class="technical-reference">Referência: <strong data-technical-name>${esc(model.name)}</strong></p><dl><div><dt>Dimensões</dt><dd>${esc(dimensions)}</dd></div><div><dt>Capacidade</dt><dd>${esc(capacity)}</dd></div><div><dt>Ficha técnica</dt><dd>Consultar a fonte oficial brasileira antes da decisão.</dd></div></dl><p class="small">Nenhum dado técnico, transformação ou aplicação é confirmado por esta demonstração.</p><a id="model-source" class="text-link" href="${esc(model.source)}" target="_blank" rel="noopener noreferrer">Fonte oficial Renault ${arrow}</a></details>`;
}
