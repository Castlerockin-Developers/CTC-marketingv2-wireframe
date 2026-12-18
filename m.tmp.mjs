import { chromium } from '@playwright/test';
const b = await chromium.launch();
const widths = (process.env.W || '1024,1280,1440,375').split(',').map(Number);
const out = [];
for (const v of (process.env.V || "2,3,4,5").split(",").map(Number)) for (const w of widths) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  await ctx.addInitScript(() => { for (const k of Object.keys(localStorage)) if (k.includes('-h1') || k.includes('-lead')) localStorage.removeItem(k); });
  const p = await ctx.newPage();
  for (const aud of ['students', 'institutions', 'companies']) {
    await p.goto(`http://localhost:3100/home-v${v}/#${aud}`, { timeout: 120000 }); await p.waitForTimeout(2500);
    const r = await p.evaluate(() => {
      const lines = (el) => Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight));
      const h = document.querySelector('main h1, h1'); const lead = h?.nextElementSibling;
      return { h1: lines(h), lead: lead ? lines(lead) : -1 };
    });
    out.push(`v${v} ${w} ${aud.padEnd(12)} h1=${r.h1} lead=${r.lead}${r.h1 > 2 || r.lead > 2 ? '  <-- over' : ''}`);
  }
  await ctx.close();
}
console.log(out.join('\n'));
await b.close();
