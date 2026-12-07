// Interruptores do site.
// CV_PUBLICO: o currículo (página e PDF) só aparece quando o João aprovar a versão limpa.
// Para gerar uma prévia local sem publicar: CV_PREVIA=1 npm run build
export const CV_PUBLICO = false;
export const cvVisivel = CV_PUBLICO || process.env.CV_PREVIA === '1';
