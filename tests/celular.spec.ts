// No celular: sem rolagem para o lado e menu abre e fecha.
import { test, expect } from '@playwright/test';
import { paginas } from './paginas';

for (const url of paginas) {
  test(`sem rolagem lateral ${url}`, async ({ page }) => {
    await page.goto(url);
    const largura = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(largura).toBeLessThanOrEqual(0);
  });
}

test('menu do celular', async ({ page }) => {
  await page.goto('/');
  const botao = page.getByRole('button', { name: 'Menu', exact: true });
  await botao.click();
  await expect(botao).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('link', { name: 'Contato' }).click();
  await expect(botao).toHaveAttribute('aria-expanded', 'false');
});
