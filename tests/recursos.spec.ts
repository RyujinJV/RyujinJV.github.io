// Testes de funcionamento: painel, dragão, menu de comandos, atalhos e idiomas.
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const erros: string[] = [];
  page.on('pageerror', (e) => { if (!/Transition was aborted/.test(e.message)) erros.push(e.message); });
  page.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
  (page as any).erros = erros;
});
test.afterEach(async ({ page }) => {
  expect((page as any).erros).toEqual([]);
});

test('perfil de dislexia liga a fonte e os espaçamentos', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Acessibilidade' }).click();
  await page.getByRole('button', { name: 'Dislexia' }).click();
  await expect(page.locator('html')).toHaveClass(/dys-font/);
  await expect(page.locator('html')).toHaveClass(/wide-text/);
  await page.getByRole('button', { name: 'Restaurar padrão' }).click();
  await expect(page.locator('html')).not.toHaveClass(/dys-font/);
});

test('menu de comandos abre com Ctrl+K e leva à seção', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');
  const busca = page.getByRole('combobox');
  await expect(busca).toBeFocused();
  await busca.fill('contato');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#contato$/);
});

test('"?" abre a lista de atalhos e Esc fecha', async ({ page }) => {
  await page.goto('/');
  await page.locator('body').press('?');
  await expect(page.getByRole('dialog', { name: 'Atalhos do teclado' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Atalhos do teclado' })).toBeHidden();
});

test('dragão: arrastar rola a página e clicar na cabeça volta ao topo', async ({ page }) => {
  await page.goto('/');
  const cabeca = page.getByRole('scrollbar');
  const b = (await cabeca.boundingBox())!;
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width / 2, b.y + 300, { steps: 6 });
  await page.mouse.up();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(300);
  const b2 = (await cabeca.boundingBox())!;
  await page.mouse.click(b2.x + b2.width / 2, b2.y + b2.height / 2);
  await expect.poll(() => page.evaluate(() => scrollY), { timeout: 5000 }).toBeLessThan(5);
});

test('dragão: teclado (End e Enter)', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('scrollbar').focus();
  await page.keyboard.press('End');
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(1000);
  await page.keyboard.press('Enter');
  await expect.poll(() => page.evaluate(() => scrollY), { timeout: 5000 }).toBeLessThan(5);
});

test('termo técnico abre explicação e Esc fecha', async ({ page }) => {
  await page.goto('/');
  const termo = page.getByRole('button', { name: 'O que é DevOps?' });
  await termo.click();
  await expect(termo).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('status').filter({ hasText: 'automação' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(termo).toHaveAttribute('aria-expanded', 'false');
});

test('versão em linguagem simples', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Ler em linguagem simples' }).click();
  await expect(page.getByText('Eu estudo no Ensino Médio')).toBeVisible();
});

test('troca de idioma para espanhol', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Mudar idioma/ }).click();
  await page.getByRole('link', { name: /Español/ }).click();
  await expect(page).toHaveURL(/\/es\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
});

test('nenhum telefone no site', async ({ page }) => {
  for (const url of ['/', '/links/', '/en/', '/es/']) {
    await page.goto(url);
    const html = await page.content();
    expect(html).not.toMatch(/98397|3375|\+55\s?11/);
  }
  const vcf = await (await page.request.get('/joao-victor-pires.vcf')).text();
  expect(vcf).not.toMatch(/TEL/);
});
