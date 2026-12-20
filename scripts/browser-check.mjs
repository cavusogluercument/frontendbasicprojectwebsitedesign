import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';

await mkdir('screenshots', { recursive: true });
await mkdir('screenshots/modules', { recursive: true });
const browser = await chromium.launch();
try {
  for (const [name, width, height] of [['desktop',1440,900],['tablet',768,1024],['mobile',390,844],['small-mobile',320,700]]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('http://127.0.0.1:8000/', { waitUntil: 'networkidle' });
    await page.screenshot({ path: 'screenshots/' + name + '.png', fullPage: true });
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, name + ': horizontal overflow');
    if (width === 1440) {
      const modules = [
        ['01-hero', '#top'], ['02-services', '#services'], ['03-projects', '#work'],
        ['04-process', '#process'], ['05-about', '#about'], ['06-contact', '#contact'],
        ['07-footer', '.footer']
      ];
      for (const [file, selector] of modules) {
        const section = page.locator(selector);
        assert.equal(await section.count(), 1, 'Missing module: ' + selector);
        await section.screenshot({ path: 'screenshots/modules/' + file + '.png', animations: 'disabled' });
      }
    }
    if (width <= 680) {
      const menu = page.locator('.menu-toggle');
      await menu.click();
      assert.equal(await menu.getAttribute('aria-expanded'), 'true');
      await page.keyboard.press('Escape');
      assert.equal(await menu.getAttribute('aria-expanded'), 'false');
      await menu.click();
      await page.locator('.nav-links a[href="#work"]').click();
      assert.equal(await menu.getAttribute('aria-expanded'), 'false');
    }
    assert.deepEqual(errors, []);
    await page.close();
    console.log(name + ': PASS');
  }
  console.log('Module screenshots: 7 captured.');
} finally {
  await browser.close();
}
