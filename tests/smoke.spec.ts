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

// the hero tabs swap only the hero by URL hash (the body below stays), and Back returns to the previous audience
test('home audience tabs switch the page', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const tabs = page.getByRole('navigation', { name: 'Who are you?' });
  for (const [tab, h1] of [['Companies', 'Campus hiring for the AI era'], ['Institutions', 'Placement training for the AI era'], ['Students', 'Campus placements for the AI era']]) {
    await tabs.getByRole('link', { name: tab }).click();
    await expect(page.locator('h1')).toContainText(h1);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'Mock tests for every company' })).toBeVisible();
  }
  await page.goBack();
  await expect(page.locator('h1')).toContainText('Placement training for the AI era');
  await page.goto('/#companies', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('h1')).toContainText('Campus hiring for the AI era');
});

// Windows laptops at 100%, 125% and 150% display scaling leave these window sizes
for (const [width, height] of [[1536, 730], [1366, 633], [1280, 585], [1093, 500]]) {
  test(`home hero fits a ${width}x${height} window`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const bottom = (name: string) => page.locator('[data-hide-sticky]').first().getByRole('link', { name }).evaluate((e) => e.getBoundingClientRect().bottom);
    expect(await page.locator('[data-hide-sticky]').first().evaluate((e) => Math.round(e.getBoundingClientRect().bottom))).toBeLessThanOrEqual(height);
    expect(await bottom('Start practicing free')).toBeLessThan(height - 50);
    expect(await bottom('Scroll to explore')).toBeLessThan(height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
  });
}

test('home hero leaves room for the numbers, its cards flip, and they stay still for reduced motion', async ({ page }) => {
  const turned = () => page.locator('.hero .plate').evaluateAll((e) => e.map((p) => getComputedStyle(p).transform).join());
  const moves = async () => { const a = await turned(); await page.waitForTimeout(400); return a !== (await turned()); };
  const bottom = () => page.locator('[data-hide-sticky]').first().evaluate((e) => Math.round(e.getBoundingClientRect().bottom));
  await page.setViewportSize({ width: 1280, height: 800 }); // the cards stand on the right
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.hero .plate')).toHaveCount(3);
  await expect.poll(moves, { timeout: 10_000 }).toBe(true); // the first flip comes after 2.4 seconds
  // the ticket under the hero is cut by the fold: figures in view, the rest below
  const ticket = (sel: string) => page.locator(sel).first().evaluate((e) => e.getBoundingClientRect().bottom);
  expect(await ticket('.trust dd')).toBeLessThan(800);
  expect(await ticket('.trust dl')).toBeGreaterThan(800);
  await page.getByRole('link', { name: 'Scroll to explore' }).click();
  // late content and a late load event must not stop the glide
  await page.evaluate(() => { document.body.append(Object.assign(document.createElement('div'), { style: 'height:3px' })); [60, 200, 400].forEach((t) => setTimeout(() => window.dispatchEvent(new Event('load')), t)); });
  await expect.poll(bottom, { timeout: 10_000 }).toBeLessThan(80); // a stopped glide never gets there; a busy machine only needs longer
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.hero .plate')).toHaveCount(3);
  await page.waitForTimeout(3000); // past the first flip, so a wrongly running animation would show
  expect(await moves()).toBe(false);
});
