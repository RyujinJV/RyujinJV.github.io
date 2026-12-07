// Gera as imagens de prévia (Open Graph) de cada página, nos três idiomas.
// Uso: npm run og   (precisa do Chromium do Playwright: npx playwright install chromium)
// Saída: public/images/og/<pagina>-<idioma>.jpg (1200 × 630)
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const font = (p) => `data:font/woff2;base64,${readFileSync(root + 'node_modules/' + p).toString('base64')}`;
const grotesk = font('@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2');
const inter = font('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2');
const simbolo = `data:image/svg+xml;base64,${readFileSync(root + 'public/brand/simbolo-ouro.svg').toString('base64')}`;

const paginas = {
  home: { pt: ['João Victor Pires', 'Desenvolvimento de Sistemas · DevOps e Cloud'], en: ['João Victor Pires', 'Systems Development · DevOps and Cloud'], es: ['João Victor Pires', 'Desarrollo de Sistemas · DevOps y Cloud'] },
  marca: { pt: ['Identidade visual', 'O dragão do infinito, cores e tipografia'], en: ['Brand identity', 'The infinite dragon, colors and typography'], es: ['Identidad visual', 'El dragón del infinito, colores y tipografía'] },
  a11y: { pt: ['Acessibilidade', 'Recursos, atalhos e como avisar de problemas'], en: ['Accessibility', 'Features, shortcuts and how to report problems'], es: ['Accesibilidad', 'Recursos, atajos y cómo avisar de problemas'] },
  agora: { pt: ['Agora', 'O que estou estudando, construindo e procurando'], en: ['Now', 'What I am studying, building and looking for'], es: ['Ahora', 'Lo que estoy estudiando, construyendo y buscando'] },
  trabalho: { pt: ['Como eu trabalho', 'Os cuidados que levo para cada projeto'], en: ['How I work', 'The care I put into every project'], es: ['Cómo trabajo', 'El cuidado que pongo en cada proyecto'] },
  links: { pt: ['Links', 'GitHub, LinkedIn, e-mail e QR code'], en: ['Links', 'GitHub, LinkedIn, email and QR code'], es: ['Enlaces', 'GitHub, LinkedIn, correo y código QR'] },
  mudancas: { pt: ['Mudanças no site', 'O que mudou em cada versão'], en: ['Site changes', 'What changed in each version'], es: ['Cambios en el sitio', 'Lo que cambió en cada versión'] },
  projetos: { pt: ['Projetos', 'Estudos de caso, com o status real'], en: ['Projects', 'Case studies, with their real status'], es: ['Proyectos', 'Estudios de caso, con su estado real'] },
  cv: { pt: ['Currículo', 'João Victor Pires'], en: ['Résumé', 'João Victor Pires'], es: ['Currículum', 'João Victor Pires'] },
};

const html = (titulo, sub) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:G;src:url(${grotesk}) format('woff2');font-weight:100 900}
@font-face{font-family:I;src:url(${inter}) format('woff2');font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:radial-gradient(circle at 78% 30%,#1a2858 0,#0B1430 55%,#070d22 100%);color:#F5F3EE;font-family:I;position:relative;overflow:hidden}
.stars{position:absolute;inset:0;background-image:radial-gradient(1.5px 1.5px at 12% 20%,#fff8 50%,transparent 51%),radial-gradient(1px 1px at 30% 70%,#fff6 50%,transparent 51%),radial-gradient(1.5px 1.5px at 55% 15%,#fff7 50%,transparent 51%),radial-gradient(1px 1px at 85% 85%,#fff6 50%,transparent 51%),radial-gradient(1px 1px at 45% 45%,#fff5 50%,transparent 51%),radial-gradient(1.5px 1.5px at 92% 12%,#fff7 50%,transparent 51%)}
.dragon{position:absolute;right:40px;top:65px;width:470px;height:470px}
.txt{position:absolute;left:80px;top:0;bottom:0;width:640px;display:flex;flex-direction:column;justify-content:center;gap:26px}
h1{font-family:G;font-weight:600;font-size:${titulo.length > 18 ? 70 : 84}px;line-height:1.02;color:#E3B55A;letter-spacing:.01em}
p{font-size:32px;line-height:1.35;color:#A9B3CF;max-width:600px}
.brand{position:absolute;left:80px;bottom:56px;font-family:G;font-weight:600;font-size:28px;letter-spacing:.08em;color:#E3B55A}
.brand span{font-family:I;font-weight:500;letter-spacing:0;color:#A9B3CF;font-size:22px}
.line{position:absolute;left:80px;top:62px;width:80px;height:4px;background:#E3B55A;border-radius:4px}
</style></head><body><div class="stars"></div><img class="dragon" src="${simbolo}"><div class="line"></div>
<div class="txt"><h1>${titulo}</h1><p>${sub}</p></div><div class="brand">RYUJIN<span>.dev</span></div></body></html>`;

mkdirSync(root + 'public/images/og', { recursive: true });
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [key, langs] of Object.entries(paginas)) {
  for (const [lang, [titulo, sub]] of Object.entries(langs)) {
    await page.setContent(html(titulo, sub), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `${root}public/images/og/${key}-${lang}.jpg`, type: 'jpeg', quality: 82 });
  }
}
await browser.close();
console.log('Imagens de prévia geradas em public/images/og/');
