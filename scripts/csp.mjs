// Política de segurança de conteúdo (CSP) para o site estático.
// O GitHub Pages não deixa configurar cabeçalhos, então a política vai numa <meta> em cada página.
// Este script roda depois do build: calcula o hash de cada <script> embutido na página
// (só eles podem rodar, além dos arquivos do próprio site) e coloca a <meta> logo no início do <head>.
// O VLibras (gov.br) é a única origem externa permitida, porque só carrega quando a pessoa liga.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const VLIBRAS = 'https://vlibras.gov.br https://*.vlibras.gov.br';

function policy(hashes) {
  return [
    "default-src 'self'",
    `script-src 'self' ${hashes.map((h) => `'${h}'`).join(' ')} ${VLIBRAS} 'wasm-unsafe-eval'`,
    `style-src 'self' 'unsafe-inline' ${VLIBRAS}`,
    `img-src 'self' data: blob: ${VLIBRAS}`,
    `font-src 'self' data: ${VLIBRAS}`,
    `connect-src 'self' ${VLIBRAS}`,
    `media-src 'self' blob: ${VLIBRAS}`,
    `frame-src ${VLIBRAS}`,
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    'upgrade-insecure-requests',
  ].join('; ');
}

const files = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.html')) files.push(p);
  }
})(dist);

let total = 0;
for (const file of files) {
  let html = readFileSync(file, 'utf8');
  html = html.replace(/<meta http-equiv="content-security-policy"[^>]*>/i, '');
  const hashes = new Set();
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1];
    if (/type="application\/ld\+json"/i.test(attrs)) continue; // dados, não código
    hashes.add('sha256-' + createHash('sha256').update(m[2], 'utf8').digest('base64'));
  }
  const meta = `<meta http-equiv="content-security-policy" content="${policy([...hashes])}">`;
  html = html.replace(/<meta charset="utf-8"\s*\/?>/i, (c) => `${c}${meta}`);
  writeFileSync(file, html);
  total++;
}
console.log(`CSP aplicada em ${total} páginas.`);
