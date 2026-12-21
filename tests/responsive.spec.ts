import { test, expect, type Page } from '@playwright/test';
import { ROUTES } from '../content/routes';

// Every page in ROUTES at every project width: layout, one h1, header row, console errors, alt text, accessible names, links, mobile menu.
// Dev-only drafts and the styleguide are skipped. Dynamic routes get sample slugs.
const SKIP = new Set<string>([ROUTES.homeV2, ROUTES.homeV3, ROUTES.homeV4, ROUTES.homeV5, ROUTES.styleguide]);
const paths = [
  ...Object.values(ROUTES).flatMap((v) => (typeof v === 'string' && !SKIP.has(v) ? [v] : [])),
  ROUTES.company('infosys'), ROUTES.companyGame('capgemini'), ROUTES.companyPseudocode('capgemini'),
  ROUTES.course('java'), ROUTES.product('jobs'),
];

const checkedLinks = new Map<string, number>(); // per worker: href -> status

for (const path of paths) {
  test(`${path} is responsive and clean`, async ({ page, request }, info) => {
    test.setTimeout(90_000);
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    expect((await page.goto(path))?.status()).toBe(200);
    await page.waitForLoadState('load');
    const w = page.viewportSize()!.width;
    const r = await page.evaluate(() => {
      const vw = window.innerWidth;
      const clipper = (el: Element) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p); if (/hidden|clip|auto|scroll/.test(o.overflowX) && p.getBoundingClientRect().right <= vw + 1) return true; } return false; };
      const visible = (el: Element) => { const b = el.getBoundingClientRect(); return b.width > 0 && b.height > 0 && !el.closest('[aria-hidden=true],[role=img],.layer,header [role=dialog]'); };
      const name = (el: Element) => (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.textContent || (el as HTMLInputElement).title || el.querySelector('img[alt]:not([alt=""])')?.getAttribute('alt') || '').trim();
      const main = document.querySelector('main') || document.body;
      return {
        h1: document.querySelectorAll('h1').length,
        overflow: document.documentElement.scrollWidth - vw,
        spill: [...main.querySelectorAll('*')].filter((el) => visible(el) && el.getBoundingClientRect().right > vw + 1 && !clipper(el)).slice(0, 5).map((el) => `${el.tagName}.${String(el.className).slice(0, 50)}`),
        clippedText: [...main.querySelectorAll('h1,h2,h3,h4,p,a,button,li,span')].filter((el) => { const o = getComputedStyle(el); return visible(el) && /hidden|clip/.test(o.overflowX) && o.textOverflow !== 'ellipsis' && el.clientWidth > 1 /* skip .sr-only */ && el.scrollWidth > el.clientWidth + 1 && !!el.textContent?.trim() && el.children.length === 0; }).slice(0, 5).map((el) => (el.textContent || '').trim().slice(0, 40)),
        noAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).map((i) => i.src),
        noName: [...document.querySelectorAll('a[href],button,[role=button]')].filter((el) => visible(el) && !name(el)).map((el) => el.outerHTML.slice(0, 80)),
        unlabelled: [...document.querySelectorAll('input:not([type=hidden]),select,textarea')].filter((el) => visible(el) && !(el as HTMLInputElement).labels?.length && !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby')).map((el) => el.outerHTML.slice(0, 80)),
        links: [...new Set([...document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')].map((a) => a.getAttribute('href')!.split('#')[0]).filter(Boolean))],
        headerH: document.querySelector('header > div')?.getBoundingClientRect().height ?? 0,
      };
    });
    expect(r.h1, 'h1 count').toBe(1);
    expect(r.overflow, 'horizontal overflow px').toBeLessThanOrEqual(0);
    expect(r.spill, 'elements past the right edge').toEqual([]);
    expect(r.clippedText, 'clipped text').toEqual([]);
    expect(r.noAlt, 'images without alt').toEqual([]);
    expect(r.noName, 'links/buttons without a name').toEqual([]);
    expect(r.unlabelled, 'form fields without a label').toEqual([]);
    expect(r.headerH, 'header stays one row').toBeLessThanOrEqual(72);

    if (w <= 568) { // phones: 44px tap targets (same exemptions as smoke.spec)
      const small = await page.evaluate(() => [...document.querySelectorAll('a[href],button,input,select,textarea')].filter((el) => {
        const b = el.getBoundingClientRect();
        return b.width > 0 && b.height > 0 && b.height < 43.5 && !el.closest('[aria-hidden=true],[role=img],.layer,label') && getComputedStyle(el, '::after').position !== 'absolute' && !(getComputedStyle(el).display === 'inline' && el.closest('p,li'));
      }).map((el) => `${Math.round(el.getBoundingClientRect().height)}px ${el.tagName} "${(el.textContent || '').trim().slice(0, 40)}"`));
      expect(small, 'tap targets under 44px').toEqual([]);
    }

    if (w >= 360 && w <= 414 && !path.startsWith('/guides/')) { // owner rule: hero title and description stay within 3 lines on phones (guide text comes from the CMS)
      const long = await page.locator('main h1, main h1 + p').evaluateAll((els) => els.map((el) => {
        const lines = Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight));
        return { t: el.textContent, lines };
      }).filter((x) => x.lines > 3));
      expect(long, 'hero text over 3 lines').toEqual([]);
    }

    if (w <= 1023) { // mobile menu opens and closes
      await page.getByRole('button', { name: 'Open menu' }).click();
      const dlg = page.getByRole('dialog');
      await expect(dlg).toBeVisible();
      const box = await dlg.boundingBox();
      expect(box!.x + box!.width).toBeLessThanOrEqual(w + 1);
      // a phone toolbar makes the visible area shorter than 100vh; Playwright has no toolbar, so shrink the overlay instead
      const gap = await dlg.evaluate((d) => {
        const layer = d.closest<HTMLElement>('.layer')!;
        layer.style.bottom = '56px';
        return layer.getBoundingClientRect().bottom - d.querySelector('a[data-btn=p]')!.getBoundingClientRect().bottom;
      });
      expect(gap, 'menu button hidden behind the browser toolbar').toBeGreaterThanOrEqual(0);
      await page.getByRole('button', { name: 'Close menu' }).click();
      await expect(dlg).toBeHidden();
    }

    if (info.project.name === 'desktop') { // links resolve (once per worker per href)
      const dead: string[] = [];
      for (const h of r.links) {
        if (!checkedLinks.has(h)) checkedLinks.set(h, (await request.get(h)).status());
        if (checkedLinks.get(h) !== 200) dead.push(`${h} ${checkedLinks.get(h)}`);
      }
      expect(dead, 'broken internal links').toEqual([]);
    }
    await shot(page, info.project.name, path);
    expect(errors).toEqual([]);
  });
}

const shot = (page: Page, project: string, path: string) => page.screenshot({ path: `test-results/shots/r-${project}${path.replace(/\//g, '_')}.png`, fullPage: true, caret: 'initial' });
