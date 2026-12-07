// Gera o PDF do currículo a partir da página /curriculo/ (e das versões em inglês e espanhol).
// Uso: CV_PREVIA=1 npm run build && npm run preview  (em outro terminal)  e depois  npm run cv:pdf
// Os PDFs saem em public/ e só devem ser enviados ao GitHub depois que o João aprovar.
import { chromium } from 'playwright';
const base = process.env.BASE_URL ?? 'http://localhost:4321';
const paginas = { pt: '/curriculo/', en: '/en/resume/', es: '/es/curriculum/' };
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await (await browser.newContext({ serviceWorkers: 'block' })).newPage();
for (const [lang, url] of Object.entries(paginas)) {
  await page.goto(base + url, { waitUntil: 'networkidle' });
  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: `public/curriculo-joao-victor-pires-${lang}.pdf`, format: 'A4', printBackground: true, margin: { top: '16mm', bottom: '16mm', left: '14mm', right: '14mm' } });
  console.log(`PDF gerado: ${lang}`);
}
await browser.close();
