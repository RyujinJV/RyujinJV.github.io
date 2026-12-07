// Verificação automática de acessibilidade (axe, WCAG 2.2 A e AA) em todas as páginas, nos dois temas.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { paginas } from './paginas';

for (const tema of ['dark', 'light'] as const) {
  for (const url of paginas) {
    test(`axe ${tema} ${url}`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem('ryujin-prefs', JSON.stringify({ theme: t, motion: true })), tema);
      await page.goto(url);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
    });
  }
}
