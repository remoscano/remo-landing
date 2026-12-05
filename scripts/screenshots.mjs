// Cattura la parte alta della homepage di ogni sito del portfolio.
// Gira su GitHub Actions (.github/workflows/screenshots.yml) e salva le immagini in src/assets/work/.
import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';

const sites = JSON.parse(await readFile(new URL('./sites.json', import.meta.url), 'utf8'));
const only = process.env.ONLY ? process.env.ONLY.split(',').filter(Boolean) : null;
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'it-IT' });
let ok = 0;
for (const s of sites) {
  if (only && only.length && !only.includes(s.slug)) continue;
  if (s.manual && !(only && only.includes(s.slug))) { console.log('skip (manual)', s.slug); continue; }
  const page = await ctx.newPage();
  try {
    await page.goto(s.url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(4000);
    // chiude i banner dei cookie più comuni, se presenti
    for (const name of ['Accetta tutti', 'Accetta tutto', 'Accetta', 'Accept all', 'Accept All', 'Accept', 'Alle akzeptieren', 'Akzeptieren', 'OK', 'Got it']) {
      const b = page.getByRole('button', { name, exact: true });
      if ((await b.count().catch(() => 0)) > 0) { await b.first().click({ timeout: 3000 }).catch(() => {}); await page.waitForTimeout(2500); break; }
    }
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `src/assets/work/${s.slug}.jpg`, type: 'jpeg', quality: 82 });
    ok++; console.log('ok', s.slug);
  } catch (e) {
    console.log('FAILED', s.slug, e.message);
  }
  await page.close();
}
await browser.close();
if (ok === 0) process.exit(1);
