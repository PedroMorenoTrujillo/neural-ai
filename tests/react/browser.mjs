import { chromium, expect } from '@playwright/test';
import { build, preview } from 'vite';
import { resolve } from 'node:path';

const config = {
  root: import.meta.dirname, configFile: false, logLevel: 'error',
  build: {outDir: resolve(import.meta.dirname, '../../dist/test-react'), emptyOutDir: true},
  preview: { host: '127.0.0.1', port: 0 },
};
await build(config);
const server = await preview(config);
let browser;
try {
  browser = await chromium.launch({channel: process.env.NEURAL_BROWSER_CHANNEL});
  for (const width of [320,1440]) {
    const page = await browser.newPage({viewport:{width,height:900}});
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(server.resolvedUrls.local[0]);
    const save = page.getByRole('button',{name:'Save'});
    await expect(save).toBeDisabled();
    await page.getByRole('textbox',{name:'Name'}).fill('Ana');
    await page.getByRole('combobox').click();
    await page.getByRole('option',{name:'Lisbon'}).click();
    await page.getByText('Updates',{exact:true}).click();
    await save.click();
    await expect(page.locator('output')).toHaveText('Ana · lis · yes');
    const opener = page.getByRole('button',{name:'Shipping details'});
    await opener.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(opener).toBeFocused();
    await expect(page.getByText('Atlas',{exact:true}).first()).toBeVisible();
    await expect(page.getByText('Birch',{exact:true}).first()).toBeVisible();
    expect(errors).toEqual([]);
    await page.close();
  }
} finally {
  await browser?.close();
  await server.close();
}
