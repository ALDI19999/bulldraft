// Smoke test BullDraft live app (headless Playwright).
// Checks: page renders, no console errors, leaderboard + contract address visible.
import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
  page.on('requestfailed', (r) => errors.push('REQFAIL: ' + r.url() + ' ' + (r.failure()?.errorText || '')));
  await page.goto('https://bulldraft.netlify.app/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(8000);
  const text = (await page.evaluate(() => document.body.innerText)).slice(0, 2000);
  const html = await page.content();
  console.log('URL:', page.url());
  console.log('TITLE:', await page.title());
  console.log('TEXT:', text);
  console.log('CHECKS:');
  for (const k of ['BullDraft', 'Leaderboard', '0xdc20ca86ec95a47457dfe5582c1ae5cd3b0a4483', 'NVDA', 'Draft', '2972']) {
    console.log(' ', k, '->', html.includes(k) ? 'YES' : 'no');
  }
  console.log('deploying soon present:', html.includes('deploying soon') ? 'YES (BAD)' : 'no (GOOD)');
  console.log('CONSOLE/REQ ERRORS:', errors.length ? errors.slice(0, 10) : 'none');
  await page.screenshot({ path: '/tmp/bulldraft-live.png', fullPage: true });
  console.log('screenshot: /tmp/bulldraft-live.png');
  await browser.close();
})().catch((e) => { console.error('SMOKE FAILED:', e.message); process.exit(1); });
