// VLibras: tradutor gratuito do governo federal para Libras.
// Só é carregado quando a pessoa liga a opção no painel, porque vem de outro site (vlibras.gov.br).
const SRC = 'https://vlibras.gov.br/app/vlibras-plugin.js';
let state: 'off' | 'loading' | 'ready' | 'error' = 'off';

export type VlibrasState = typeof state;

function emit() {
  window.dispatchEvent(new CustomEvent('vlibras-state', { detail: state }));
}

export function vlibrasState() {
  return state;
}

export function loadVlibras() {
  if (state === 'loading' || state === 'ready') return;
  state = 'loading';
  emit();
  const s = document.createElement('script');
  s.src = SRC;
  s.async = true;
  s.onload = () => {
    state = 'ready';
    emit();
  };
  s.onerror = () => {
    s.remove();
    state = 'error';
    emit();
  };
  document.body.appendChild(s);
}
