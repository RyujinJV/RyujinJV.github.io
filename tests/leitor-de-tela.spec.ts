// O que um leitor de tela encontra: regiões, títulos em ordem e nomes de botões e links.
// Não substitui o teste com NVDA, TalkBack e VoiceOver feito por pessoas.
import { test, expect } from '@playwright/test';
import { paginas } from './paginas';

for (const url of paginas) {
  test(`estrutura ${url}`, async ({ page }) => {
    await page.goto(url);
    const info = await page.evaluate(() => {
      const vis = (el: Element) => !!(el as HTMLElement).offsetParent || getComputedStyle(el).position === 'fixed';
      const hs = [...document.querySelectorAll('main h1, main h2, main h3, main h4')].filter(vis).map((h) => Number(h.tagName[1]));
      const pulos = hs.filter((n, i) => i > 0 && n > hs[i - 1] + 1);
      return {
        lang: document.documentElement.lang,
        title: document.title,
        h1: document.querySelectorAll('h1').length,
        main: document.querySelectorAll('main').length,
        banner: document.querySelectorAll('header.site-header').length,
        contentinfo: document.querySelectorAll('footer').length,
        pulos,
        primeiro: hs[0],
      };
    });
    expect(info.lang).toMatch(/^(pt-BR|en|es)$/);
    expect(info.title.length).toBeGreaterThan(5);
    expect(info.h1).toBe(1);
    expect(info.main).toBe(1);
    expect(info.banner).toBe(1);
    expect(info.contentinfo).toBe(1);
    expect(info.primeiro).toBe(1);
    expect(info.pulos).toEqual([]);
    // Árvore de acessibilidade: regiões principais com nome certo.
    await expect(page.getByRole('main')).toHaveCount(1);
    await expect(page.getByRole('navigation', { name: /Navegação principal|Main navigation|Navegación principal/ })).toHaveCount(1);
  });
}
