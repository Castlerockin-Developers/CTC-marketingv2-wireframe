import { test, expect } from '@playwright/test';

const paths = ['/', '/home-v2/', '/home-v3/', '/home-v4/', '/home-v5/', '/pricing/', '/colleges/', '/about/', '/contact/', '/prep/infosys/', '/ai-interviewer/', '/download/', '/download/releases/', '/aptitude/', '/contests/', '/contests/code-nova-3/'];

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
    // phones: every tap target is at least 44px tall (stretched card links and inputs inside a <label> tap through their larger parent).
    // Links inside a sentence are exempt (WCAG 2.5.8 inline exception): padding them would overlap the lines above and below.
    if (info.project.name.startsWith('mobile')) {
      const small = await page.evaluate(() => [...document.querySelectorAll('a[href],button,input,select,textarea')].filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && r.height < 43.5 && /* min-h-11 can lay out at 43.99px */ !el.closest('[aria-hidden=true],[role=img],.layer,label') && getComputedStyle(el, '::after').position !== 'absolute' && !(getComputedStyle(el).display === 'inline' && el.closest('p,li'));
      }).map((el) => `${Math.round(el.getBoundingClientRect().height)}px ${el.tagName} "${(el.textContent || '').trim().slice(0, 40)}"`));
      expect(small).toEqual([]);
    }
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

// dev-only draft: the hero tabs swap the whole page by URL hash, and Back returns to the previous audience
test('home-v2 audience tabs switch the page', async ({ page }) => {
  await page.goto('/home-v2/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('h1')).toHaveCount(1);
  await page.getByRole('navigation', { name: 'Who are you?' }).getByRole('link', { name: 'Companies' }).click();
  await expect(page).toHaveURL(/#companies$/);
  await expect(page.locator('h1')).toContainText('Campus hiring is stuck');
  await page.getByRole('navigation', { name: 'Who are you?' }).getByRole('link', { name: 'Institutions' }).click();
  await expect(page.locator('h1')).toContainText('Placement training is stuck');
  await page.goBack();
  await expect(page.locator('h1')).toContainText('Campus hiring is stuck');
  await page.goto('/home-v2/#institutions', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('h1')).toContainText('Placement training is stuck');
  await expect(page.locator('h1')).toHaveCount(1);
});

test('home audience tabs switch the page, with fixed text', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const tabs = page.getByRole('navigation', { name: 'Who are you?' });
  for (const [tab, h1] of [['Companies', 'Hire freshers'], ['Institutions', 'readiness'], ['Students', 'Prepare for placements']]) {
    await tabs.getByRole('link', { name: tab }).click();
    await expect(page.locator('h1')).toContainText(h1);
    await expect(page.locator('h1')).toHaveCount(1);
  }
  await expect(page.locator('main [contenteditable]')).toHaveCount(0);
});
