import { test, expect } from '@playwright/test';

const paths = ['/', '/pricing/', '/colleges/', '/about/', '/contact/', '/prep/infosys/', '/ai-interviewer/', '/download/', '/download/releases/', '/aptitude/', '/contests/', '/contests/code-nova-3/'];

for (const path of paths) {
  test(`${path} loads without errors`, async ({ page }, info) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1').first()).toBeVisible();
    // no horizontal scroll = no overflow at this width
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    // header stays one row: nav items don't wrap and nothing spills past the header bar
    const hd = await page.locator('header > div').first().boundingBox();
    expect(hd!.height).toBeLessThanOrEqual(72);
    expect(await page.evaluate(() => [...document.querySelectorAll('header > div:first-child > *')].every((el) => { const r = el.getBoundingClientRect(); return r.width === 0 || r.right <= window.innerWidth; }))).toBe(true);
    await page.screenshot({ path: `test-results/shots/${info.project.name}${path.replace(/\//g, '_')}.png`, fullPage: true, caret: 'initial' }); // default caret hiding injects a style that can land before hydration
    expect(errors).toEqual([]);
  });
}

// owner rule: home section headings never wrap past two lines
test('home h2 headings fit in two lines', async ({ page }) => {
  await page.goto('/');
  const long = await page.locator('main h2').evaluateAll((els) => els.map((el) => {
    const lh = parseFloat(getComputedStyle(el).lineHeight);
    return { t: el.textContent, lines: Math.round(el.getBoundingClientRect().height / lh) };
  }).filter((h) => h.lines > 2));
  expect(long).toEqual([]);
});
