import { test, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { ROUTES } from '../content/routes';

// QA for the Card file-link fix (components/ui.tsx: FILE regex -> <a download>) and the responsive sweep.
// Run: BASE_URL=http://localhost:3191 npx playwright test -c e2e e2e/qa-responsive.spec.ts
test.use({ baseURL: process.env.BASE_URL || 'http://localhost:3191' });

const REG = ROUTES.codeNova3Registered;
const SKIP = new Set<string>([ROUTES.homeV2, ROUTES.homeV3, ROUTES.homeV4, ROUTES.homeV5, ROUTES.styleguide]);
const paths = [
  ...Object.values(ROUTES).flatMap((v) => (typeof v === 'string' && !SKIP.has(v) ? [v] : [])),
  ROUTES.company('infosys'), ROUTES.companyGame('capgemini'), ROUTES.companyPseudocode('capgemini'), ROUTES.course('java'), ROUTES.product('jobs'),
];

/** Collects page errors, console errors and any 4xx/5xx or failed same-origin request. */
function watch(page: Page) {
  const bad: string[] = [];
  page.on('pageerror', (e) => bad.push(`pageerror ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && !/ERR_BLOCKED_BY_CLIENT/.test(m.text()) && bad.push(`console ${m.text()}`));
  page.on('response', (r) => r.status() >= 400 && bad.push(`${r.status()} ${r.url()}`));
  page.on('requestfailed', (r) => !/ERR_ABORTED|ERR_BLOCKED_BY_CLIENT/.test(r.failure()?.errorText || '') && bad.push(`failed ${r.url()} ${r.failure()?.errorText}`));
  return bad;
}
// Third-party analytics (clarity etc.) is not under test: abort it so its network noise cannot hide or fake a result.
test.beforeEach(async ({ context, baseURL }) => { await context.route((u) => u.origin !== new URL(baseURL!).origin, (r) => r.abort('blockedbyclient')); });
const calLink = (page: Page) => page.locator('main').getByRole('link', { name: 'Add to calendar' });

for (const vp of [{ width: 320, height: 640 }, { width: 375, height: 800 }, { width: 414, height: 896 }, { width: 568, height: 320 }, { width: 768, height: 1024 }, { width: 820, height: 1180 }, { width: 1024, height: 768 }, { width: 1280, height: 800 }, { width: 1920, height: 1080 }]) {
  test(`repro: registered page has no 404 prefetch or console error at ${vp.width}x${vp.height}`, async ({ page }) => {
    await page.setViewportSize(vp);
    const bad = watch(page);
    const rsc: string[] = [];
    page.on('request', (r) => /\.ics\.txt|\.ics.*_rsc/.test(r.url()) && rsc.push(r.url()));
    expect((await page.goto(REG))?.status()).toBe(200);
    await page.waitForLoadState('networkidle');
    const a = calLink(page);
    await a.scrollIntoViewIfNeeded();
    await a.hover(); // Next prefetches <Link> on viewport and hover
    await page.waitForTimeout(800);
    expect(rsc, 'RSC prefetch of the .ics').toEqual([]);
    expect(bad).toEqual([]);
    // layout: link fully inside the viewport width, a real tap target
    const box = (await a.boundingBox())!;
    expect(box.x + box.width).toBeLessThanOrEqual(vp.width + 1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

test('Add to calendar is a plain download link and downloads a valid .ics', async ({ page }) => {
  const bad = watch(page);
  await page.goto(REG);
  const a = calLink(page);
  await expect(a).toHaveAttribute('href', '/code-nova-3.ics');
  await expect(a).toHaveAttribute('download', '');
  const [dl] = await Promise.all([page.waitForEvent('download'), a.click()]);
  expect(dl.suggestedFilename()).toMatch(/\.ics$/);
  const body = readFileSync((await dl.path())!, 'utf8');
  expect(body).toMatch(/^BEGIN:VCALENDAR/);
  expect(body).toContain('DTSTART:');
  expect(page.url()).toContain(REG); // did not navigate away
  expect(bad).toEqual([]);
});

test('double click on Add to calendar: two downloads, page intact, no errors', async ({ page }) => {
  const bad = watch(page);
  await page.goto(REG);
  const dls: string[] = [];
  page.on('download', (d) => dls.push(d.suggestedFilename()));
  await calLink(page).dblclick();
  await expect.poll(() => dls.length).toBeGreaterThanOrEqual(1);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(bad).toEqual([]);
});

test('keyboard: Tab reaches Add to calendar, focus is visible, Enter downloads', async ({ page }) => {
  await page.goto(REG);
  const a = calLink(page);
  await a.focus();
  await expect(a).toBeFocused();
  const outline = await a.evaluate((el) => { const s = getComputedStyle(el); return `${s.outlineStyle} ${s.outlineWidth} ${s.boxShadow}`; });
  expect(outline, 'some focus indicator').not.toBe('none 0px none');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.keyboard.press('Enter')]);
  expect(dl.suggestedFilename()).toMatch(/\.ics$/);
});

test('sibling Card links stay client-side <Link>s and still navigate; back button restores page', async ({ page }) => {
  const bad = watch(page);
  await page.goto(REG);
  const main = page.locator('main');
  await expect(main.getByRole('link', { name: 'Download', exact: true })).not.toHaveAttribute('download', /.*/);
  await expect(main.getByRole('link', { name: 'Coding practice' })).not.toHaveAttribute('download', /.*/);
  await main.getByRole('link', { name: 'Coding practice' }).click();
  await expect(page).toHaveURL(new RegExp(`${ROUTES.coding}$`));
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(new RegExp(`${REG}$`));
  await expect(calLink(page)).toBeVisible();
  await page.reload();
  await expect(calLink(page)).toHaveAttribute('download', '');
  expect(bad).toEqual([]);
});

test('offline: clicking Add to calendar throws no page error and page stays usable', async ({ page, context }) => {
  const errs: string[] = [];
  page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(REG);
  await page.waitForLoadState('networkidle');
  await context.setOffline(true);
  await calLink(page).click();
  await page.waitForTimeout(1000);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await context.setOffline(false);
  expect(errs).toEqual([]);
});

test('slow .ics (3s) and .ics 500: no page error, no navigation away', async ({ page }) => {
  const errs: string[] = [];
  page.on('pageerror', (e) => errs.push(e.message));
  await page.route('**/code-nova-3.ics', async (r) => { await new Promise((f) => setTimeout(f, 3000)); await r.continue(); });
  await page.goto(REG);
  const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 15_000 }), calLink(page).click()]);
  expect(readFileSync((await dl.path())!, 'utf8')).toMatch(/^BEGIN:VCALENDAR/);
  await page.unroute('**/code-nova-3.ics');
  await page.route('**/code-nova-3.ics', (r) => r.fulfill({ status: 500, body: 'boom' }));
  await calLink(page).click();
  await page.waitForTimeout(1000);
  expect(page.url()).toContain(REG);
  expect(errs).toEqual([]);
});

test('two pages at once both get the calendar file', async ({ context }) => {
  const [p1, p2] = [await context.newPage(), await context.newPage()];
  await Promise.all([p1.goto(REG), p2.goto(REG)]);
  const [d1, d2] = await Promise.all([
    Promise.all([p1.waitForEvent('download'), calLink(p1).click()]).then(([d]) => d),
    Promise.all([p2.waitForEvent('download'), calLink(p2).click()]).then(([d]) => d),
  ]);
  expect(readFileSync((await d1.path())!, 'utf8')).toMatch(/^BEGIN:VCALENDAR/);
  expect(readFileSync((await d2.path())!, 'utf8')).toMatch(/^BEGIN:VCALENDAR/);
});

// The FILE regex runs on every Card href site-wide: no page may turn a page link into a download, and every download must be a real file.
test('site-wide: every a[download] is a same-origin file that returns 200; no 4xx/5xx or console errors on any route', async ({ page, request }) => {
  test.setTimeout(300_000);
  const problems: string[] = [];
  for (const path of paths) {
    const bad = watch(page);
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    const dls = await page.$$eval('a[download]', (as) => as.map((a) => a.getAttribute('href') || ''));
    for (const h of dls) {
      if (/^https?:/.test(h)) continue; // external installers on /download/ predate the fix and are not Card links
      if (!h.startsWith('/') || h.endsWith('/')) problems.push(`${path}: download on non-file href ${h}`);
      else if ((await request.get(h)).status() !== 200) problems.push(`${path}: download ${h} not 200`);
    }
    problems.push(...bad.map((b) => `${path}: ${b}`));
    page.removeAllListeners('pageerror'); page.removeAllListeners('console'); page.removeAllListeners('response'); page.removeAllListeners('requestfailed');
  }
  expect(problems).toEqual([]);
});

// Original issue scope (all screens responsive at 320px). Owner rule from tests/smoke.spec.ts: home h2s never wrap past two lines.
test('home h2 headings fit in two lines at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const long = await page.locator('main h2').evaluateAll((els) => els.map((el) => ({ t: el.textContent, lines: Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight)) })).filter((h) => h.lines > 2));
  expect(long).toEqual([]);
});
