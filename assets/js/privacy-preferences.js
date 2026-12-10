import {consentPolicy, effectiveChoices, readPreferences} from './consent.js';

const controls = document.querySelector('#preference-controls');
const settings = [...controls.querySelectorAll('input[data-category]')];
const save = document.querySelector('#save-preferences');
const reset = document.querySelector('#reset-preferences');
const status = document.querySelector('#preference-status');

function render(record) {
  const choices = effectiveChoices(record);
  for (const input of settings) {
    input.checked = choices[input.dataset.category];
    input.disabled = !consentPolicy.categories[input.dataset.category];
    input.parentElement.querySelector('span').textContent = input.disabled ? 'Desativado' : '';
  }
  save.hidden = settings.every(input => input.disabled);
  reset.hidden = save.hidden && record === null;
}

save.addEventListener('click', () => {
  const choices = Object.fromEntries(settings.map(input => [
    input.dataset.category, !input.disabled && input.checked,
  ]));
  const record = {version: consentPolicy.version, choices};
  try {
    localStorage.setItem(consentPolicy.storageKey, JSON.stringify(record));
    render(record);
    status.textContent = 'Preferências salvas neste navegador.';
  } catch {
    render(readPreferences());
    status.textContent = 'O navegador não permitiu salvar suas preferências.';
  }
});

reset.addEventListener('click', () => {
  try {
    localStorage.removeItem(consentPolicy.storageKey);
    render(null);
    status.textContent = 'Preferências removidas. As categorias opcionais estão desativadas.';
    status.focus();
  } catch {
    status.textContent = 'O navegador não permitiu remover suas preferências.';
  }
});

window.addEventListener('storage', event => {
  if (event.key === consentPolicy.storageKey || event.key === null) render(readPreferences());
});
render(readPreferences());
