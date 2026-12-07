// Preferências do visitante (tema e acessibilidade), salvas no navegador.
// A mesma lógica roda antes da página aparecer em PrefsInit.astro (versão em JS puro): mantenha as duas iguais.
export const CVD_TYPES = [
  'protanopia', 'protanomalia', 'deuteranopia', 'deuteranomalia',
  'tritanopia', 'tritanomalia', 'acromatopsia', 'acromatomalia',
] as const;
export type Cvd = (typeof CVD_TYPES)[number];

/** Tamanhos de texto do controle deslizante, em % do tamanho normal. */
export const TEXT_SCALES = [100, 112.5, 125, 137.5, 162.5, 200] as const;

export type Prefs = {
  theme?: 'dark' | 'light'; // vazio = segue a hora de São Paulo
  scale?: number; // índice em TEXT_SCALES
  text?: 'normal' | 'large' | 'xlarge'; // formato antigo, convertido para scale
  hc?: boolean; // vazio = segue o "aumentar contraste" do aparelho
  motion?: boolean; // true = animações desligadas
  font?: boolean | 'atkinson' | 'opendyslexic';
  links?: boolean;
  spacing?: boolean;
  guide?: boolean;
  cursor?: boolean;
  measure?: boolean; // linhas mais curtas
  reader?: boolean; // modo leitura
  deco?: boolean; // esconder decoração
  cvd?: Cvd;
  libras?: boolean;
};

const KEY = 'ryujin-prefs';

export function readPrefs(): Prefs {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
}

export function savePrefs(next: Prefs) {
  localStorage.setItem(KEY, JSON.stringify(next));
  apply(next);
  window.dispatchEvent(new CustomEvent('prefs-change'));
}

/** Tema pela hora de São Paulo: dia (6h às 18h) é o céu ao amanhecer, noite é o céu noturno. */
export function autoTheme(): 'dark' | 'light' {
  const h = Number(new Intl.DateTimeFormat('en-US', { hour: 'numeric', hourCycle: 'h23', timeZone: 'America/Sao_Paulo' }).format(new Date()));
  return h >= 6 && h < 18 ? 'light' : 'dark';
}

export function scaleIndex(p: Prefs) {
  if (typeof p.scale === 'number') return Math.min(TEXT_SCALES.length - 1, Math.max(0, p.scale));
  return p.text === 'xlarge' ? 3 : p.text === 'large' ? 1 : 0;
}

export function fontChoice(p: Prefs): '' | 'atkinson' | 'opendyslexic' {
  if (p.font === true) return 'atkinson';
  return p.font || '';
}

export function contrastOn(p: Prefs) {
  return typeof p.hc === 'boolean' ? p.hc : matchMedia('(prefers-contrast: more)').matches;
}

export function apply(p: Prefs) {
  const d = document.documentElement;
  d.dataset.theme = p.theme || autoTheme();
  d.style.fontSize = `${TEXT_SCALES[scaleIndex(p)]}%`;
  d.classList.toggle('hc', contrastOn(p));
  d.classList.toggle('no-motion', !!p.motion);
  const f = fontChoice(p);
  d.classList.toggle('easy-font', f === 'atkinson');
  d.classList.toggle('dys-font', f === 'opendyslexic');
  d.classList.toggle('ul-links', !!p.links);
  d.classList.toggle('wide-text', !!p.spacing);
  d.classList.toggle('reading-guide', !!p.guide);
  d.classList.toggle('big-cursor', !!p.cursor);
  d.classList.toggle('narrow-text', !!p.measure);
  d.classList.toggle('reader', !!p.reader);
  d.classList.toggle('no-deco', !!p.deco || !!p.reader);
  if (p.cvd && (CVD_TYPES as readonly string[]).includes(p.cvd)) d.dataset.cvd = p.cvd;
  else delete d.dataset.cvd;
}

/** Animações permitidas? Respeita o painel e a configuração do sistema. */
export function motionAllowed() {
  return (
    !document.documentElement.classList.contains('no-motion') &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** Perfis prontos: ligam várias opções de uma vez. */
export const PROFILES: Record<string, Partial<Prefs>> = {
  visao: { scale: 3, hc: true, cursor: true, spacing: true },
  dislexia: { font: 'opendyslexic', spacing: true, links: true, measure: true },
  tdah: { guide: true, motion: true, deco: true, measure: true },
  movimento: { motion: true, deco: true },
};
