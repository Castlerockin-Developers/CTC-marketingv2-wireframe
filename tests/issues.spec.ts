import { test, expect, type Page } from '@playwright/test';

// Regression checks for the Dec 2026 landing-page issues (#8, #9/#11, #15, #16, #20, #27). Run in one project: they don't depend on width.
test.skip(({ viewport }) => viewport?.width !== 1280, 'desktop only');

const PAGES = ['/', '/students/', '/prep/', '/prep/infosys/', '/mock-tests/', '/courses/', '/aptitude/', '/coding/', '/ctc-score/', '/ai-interviewer/', '/resume-builder/', '/colleges/', '/colleges/placement-training/', '/colleges/proctored-exams/', '/colleges/readiness-analytics/', '/pricing/', '/about/', '/contests/', '/download/', '/faq/'];
const MAX_WORDS = 45; // #8: no paragraph on a marketing page longer than this

const visit = async (page: Page, path: string) => { expect((await page.goto(path))?.status()).toBe(200); };

for (const path of PAGES) {
  test(`${path}: short copy, loaded images, one button style, no case-study link`, async ({ page }) => {
    await visit(page, path);
    const r = await page.evaluate((max) => {
      const words = (el: Element) => (el.textContent || '').trim().split(/\s+/).filter(Boolean).length;
      const ratio = (a: number[], b: number[]) => { // WCAG contrast of two rgb colours
        const L = (c: number[]) => { const [R, G, B] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * R + 0.7152 * G + 0.0722 * B; };
        const [x, y] = [L(a), L(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05);
      };
      const rgb = (s: string) => (s.match(/[\d.]+/g) || []).map(Number);
      const main = document.querySelector('main') || document.body;
      return {
        // #8 long paragraphs (FAQ answers and legal/article prose are exempt)
        long: [...main.querySelectorAll('p')].filter((p) => !p.closest('details,article,[aria-hidden=true],[role=img]') && words(p) > max).map((p) => `${words(p)}w: ${p.textContent!.trim().slice(0, 70)}`),
        // #9/#11 images: every visible image loaded, none is a placeholder
        broken: [...document.images].filter((i) => i.loading !== 'lazy' && i.complete && i.naturalWidth === 0).map((i) => i.src),
        placeholder: [...main.querySelectorAll('.placeholder,[data-placeholder]')].length,
        // #27 no arrow-chip buttons, and every filled button is readable
        chips: [...document.querySelectorAll('a[data-btn] > span.rounded-full, a[data-btn] > span[aria-hidden=true].rounded-full')].length,
        lowContrast: [...document.querySelectorAll('a[data-btn=p]')].filter((a) => { const s = getComputedStyle(a); const bg = rgb(s.backgroundColor); return a.getBoundingClientRect().width > 0 && bg[3] !== 0 && ratio(rgb(s.color), bg) < 4.5; }).map((a) => a.textContent),
        // #20 no link to the empty case-studies page
        caseLinks: [...document.querySelectorAll('a[href*="case-studies"]')].length,
      };
    }, MAX_WORDS);
    expect(r.long, 'paragraphs over the word limit').toEqual([]);
    expect(r.broken).toEqual([]);
    expect(r.placeholder).toBe(0);
    expect(r.chips, 'arrow-chip buttons').toBe(0);
    expect(r.lowContrast).toEqual([]);
    expect(r.caseLinks).toBe(0);
  });
}

test('#15 hero stats: every number sits directly above its label', async ({ page }) => {
  await visit(page, '/');
  const pairs = await page.locator('main dl > div').evaluateAll((ds) => ds.map((d) => {
    const n = d.querySelector('dd')!.getBoundingClientRect(), l = d.querySelector('dt')!.getBoundingClientRect();
    return { above: n.bottom <= l.top + 1, centred: Math.abs((n.left + n.right) / 2 - (l.left + l.right) / 2) < 4 };
  }));
  expect(pairs.length).toBeGreaterThan(0);
  for (const p of pairs) expect(p).toEqual({ above: true, centred: true });
});

test('#16 CRT is spelled out where it is introduced', async ({ page }) => {
  await visit(page, '/colleges/placement-training/');
  await expect(page.locator('main')).toContainText(/Campus recruitment training \(CRT\)/i);
  await visit(page, '/colleges/');
  const text = (await page.locator('main').textContent()) || '';
  const first = text.indexOf('CRT');
  expect(first).toBeGreaterThan(-1);
  expect(text.slice(Math.max(0, first - 40), first + 4)).toMatch(/(training|Recruitment Training) \(CRT/i);
});

test('#20 empty case-studies page is hidden from nav, footer and sitemap', async ({ page, request }) => {
  await visit(page, '/colleges/');
  await page.getByRole('button', { name: /For colleges/i }).hover().catch(() => {});
  expect(await page.locator('a[href*="case-studies"]').count()).toBe(0);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).not.toContain('case-studies');
});

test('#27 photo CTAs: secondary button and caption have a solid backing', async ({ page }) => {
  await visit(page, '/');
  const alphas = await page.locator('main section[data-hide-sticky]').last().evaluate((s) =>
    [...s.querySelectorAll('a:not([data-btn]):not(nav a), p.rounded-full')].map((el) => Number((getComputedStyle(el).backgroundColor.match(/[\d.]+/g) || [])[3] ?? 1)));
  expect(alphas.length).toBeGreaterThan(0);
  for (const a of alphas) expect(a).toBeGreaterThanOrEqual(0.5);
});

// Code review fixes
test('page still renders when storage is blocked', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    for (const k of ['localStorage', 'sessionStorage']) Object.defineProperty(window, k, { get() { throw new DOMException('blocked', 'SecurityError'); } });
  });
  await visit(page, '/');
  await expect(page.locator('h1')).toBeVisible();
  await page.getByRole('button', { name: 'Close banner' }).click();
  await expect(page.getByRole('button', { name: 'Close banner' })).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('closed promo banner stays closed while browsing, and a refresh brings it back for good', async ({ page }) => {
  await visit(page, '/');
  const x = page.getByRole('button', { name: 'Close banner' });
  await x.click();
  await page.locator('footer').getByRole('link', { name: 'About us' }).evaluate((a: HTMLElement) => a.click());
  await page.waitForURL('**/about/');
  await expect(page.locator('h1')).toContainText('About');
  await expect(x).toHaveCount(0);
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(x).toBeVisible();
  await page.waitForTimeout(1500); // it used to show for a moment and then vanish
  await expect(x).toBeVisible();
});

test('student promo banner stays off college pages and the Infosys page', async ({ page }) => {
  const promo = page.locator('a[href$="/prep/infosys/#sample"]').filter({ hasText: 'Try a free mock test' });
  await visit(page, '/');
  await expect(promo).toHaveCount(1);
  for (const p of ['/colleges/', '/colleges/demo/', '/prep/infosys/']) { await visit(page, p); await expect(promo).toHaveCount(0); }
});

test('buttons keep their shape on keyboard focus', async ({ page }) => {
  await visit(page, '/pricing/');
  let r: { radius: string; visible: boolean; el: string } | null = null;
  for (let i = 0; i < 40 && !r; i++) { // Tab like a keyboard user until a button has focus
    await page.keyboard.press('Tab');
    r = await page.evaluate(() => { const a = document.activeElement as HTMLElement; return a.matches('a[data-btn]') ? { radius: getComputedStyle(a).borderRadius, visible: a.matches(':focus-visible'), el: a.textContent || '' } : null; });
  }
  expect(r?.visible).toBe(true);
  const unfocused = await page.locator('a[data-btn]', { hasText: r!.el }).first().evaluate((a) => { (a as HTMLElement).blur(); return getComputedStyle(a).borderRadius; });
  expect(r!.radius).toBe(unfocused);
});

test('Back returns to where the reader was', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await visit(page, '/');
  await page.evaluate(() => scrollTo(0, 2500));
  await page.waitForTimeout(300);
  await page.locator('footer a[href="/pricing/"], header a[href="/pricing/"]').first().evaluate((a: HTMLElement) => a.click());
  await expect(page).toHaveURL(/\/pricing\/$/);
  await page.goBack();
  await expect.poll(() => page.evaluate(() => Math.abs(scrollY - 2500))).toBeLessThan(60);
});

test('a slow machine switches to light mode, a remembered one starts in it', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  // every frame reported 40 ms after the last one
  await page.addInitScript(() => { let t = 0; const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (f) => raf(() => f((t += 40))); });
  await visit(page, '/');
  await expect(page.locator('html[data-lite]')).toHaveCount(1, { timeout: 10_000 });
  await page.goto('/pricing/');
  await expect(page.locator('html[data-lite]')).toHaveCount(1, { timeout: 900 });
});
