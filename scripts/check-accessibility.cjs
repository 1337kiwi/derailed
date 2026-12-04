// Optional browser regression check; usage and scope: docs/accessibility.md.
const assert = require('node:assert/strict');
const { readdirSync } = require('node:fs');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const base = process.argv[2] || 'http://localhost:4321';

async function check(page) {
  for (const [url, id] of [['/', 'techniques'], ['/sightings/', 'sightings']]) {
    await page.goto(base + url);
    await page.keyboard.press('Tab');
    assert.equal(await page.locator(':focus').textContent(), 'Skip to main content');
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('main:focus').count(), 1);

    const field = page.getByRole('searchbox', { name: `Filter ${id}` });
    const status = page.getByRole('status');
    const rows = page.locator(`#${id} tbody tr`);
    await field.fill('no-match-for-this-string');
    assert.match(await status.innerText(), /^0 of /);
    assert.equal(await page.locator(`#${id} tbody tr:visible`).count(), 0);
    await field.fill('');

    const toggle = page.locator('.filter button[aria-pressed]').first();
    await toggle.focus();
    await page.keyboard.press('Space');
    assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
    const f = new URL(page.url()).searchParams.get('f');
    assert.ok(f);
    assert.ok(await rows.evaluateAll((rs, tag) => rs.every(r => r.hidden !== r.dataset.tags.split(' ').includes(tag)), f));
    const head = page.locator(`#${id} th[data-key="${id === 'techniques' ? 'sightings' : 'seen'}"]`);
    const prev = await head.getAttribute('aria-sort');
    await head.getByRole('button').focus();
    await page.keyboard.press('Enter');
    const next = await head.getAttribute('aria-sort');
    assert.ok(next && next !== prev);
    assert.match(await status.innerText(), new RegExp(`${next}\\.`));
    assert.equal(await page.locator('th[aria-sort]').count(), 1);
    const values = await rows.evaluateAll(rs => rs.map(r => (r.querySelector('td[data-v]')).dataset.v));
    const cmp = id === 'techniques' ? (a, b) => a - b : (a, b) => a.localeCompare(b);
    assert.deepEqual(values, [...values].sort((a, b) => next === 'ascending' ? cmp(a, b) : cmp(b, a)));
    await page.reload();
    assert.equal(await head.getAttribute('aria-sort'), next);
    assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
    await page.getByRole('button', {name: /^Remove /}).focus();
    await page.keyboard.press('Space');
    assert.equal(await field.evaluate(e => e === document.activeElement), true);
    assert.equal(new URL(page.url()).searchParams.has('f'), false);
  }

  await page.setViewportSize({width: 320, height: 640});
  await page.goto(base + '/taxonomy/#glossary');
  assert.ok((await page.locator('#glossary').boundingBox()).y >= -1);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
  await page.getByRole('link', {name: 'Site index', exact: true}).click();
  for (const path of ['/contribute/', '/api/', '/techniques/asymmetric-unicode-honeytoken/']) {
    await page.locator(`main a[href="${path}"]`).click();
    assert.ok((await page.locator('main h1').textContent()).trim());
    await page.goBack();
  }
}

async function scan(page) {
  const docs = readdirSync('dist', {recursive: true}).filter(f => f.endsWith('.html') && f !== 'techniques/index.html');
  const failures = [], reviews = [];
  for (const width of [1280, 320]) {
    await page.setViewportSize({width, height: 720});
    for (const doc of docs) {
      const path = '/' + doc.replace(/index\.html$/, '');
      await page.goto(base + path);
      await page.addScriptTag({path: process.env.AXE_PATH});
      const {violations, incomplete} = await page.evaluate(() => axe.run({runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']}}));
      for (const [issues, out] of [[violations, failures], [incomplete, reviews]]) {
        for (const issue of issues) out.push({width, path, rule: issue.id, targets: issue.nodes.map(n => n.target)});
      }
    }
  }
  console.log(JSON.stringify({documents: docs.length, failures, needsReview: reviews}, null, 2));
  assert.equal(failures.length, 0);
}

(async () => {
  const browser = await chromium.launch({channel: 'chrome'});
  try {
    const page = await browser.newPage({viewport: {width: 1280, height: 720}});
    // Exercise checkout assets, independent of third-party font availability.
    await page.route(/^https?:\/\//, route => new URL(route.request().url()).origin === new URL(base).origin ? route.continue() : route.abort());
    await check(page);
    if (process.env.AXE_PATH) await scan(page);
    console.log('Accessibility regression checks passed');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
