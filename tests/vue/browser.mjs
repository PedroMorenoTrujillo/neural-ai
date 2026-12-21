import { chromium, expect } from '@playwright/test';
import { build, preview } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'node:path';

const config = {
  root: import.meta.dirname, configFile:false, logLevel:'error', plugins:[vue()],
  build:{outDir:resolve(import.meta.dirname,'../../dist/test-vue'),emptyOutDir:true},
  preview:{host:'127.0.0.1', port:0},
};
await build(config);
const server = await preview(config);
let browser;
try {
  browser = await chromium.launch({channel:process.env.NEURAL_BROWSER_CHANNEL});
  for (const width of [320,1440]) {
    const page = await browser.newPage({viewport:{width,height:900}});
    page.setDefaultTimeout(5000);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(server.resolvedUrls.local[0]);
    const save = page.getByRole('button',{name:'Save'});
    await expect(save).toBeDisabled();
    await page.getByRole('textbox',{name:'Name'}).fill('Ana');
    const box=page.getByRole('checkbox',{name:'Confirm'});
    await box.press('Space');
    await expect(save).toBeEnabled();
    await save.press('Enter');
    await expect(page.locator('output')).toHaveText('Ana');
    await page.getByRole('link',{name:'Help'}).hover();
    await expect(page.getByText('Open the guide in a new tab')).toBeVisible();
    await page.getByRole('link',{name:'Help'}).press('Escape');
    await expect(page.getByText('Open the guide in a new tab')).not.toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
    await page.close();
    console.log('Vue form and directive passed at', width);
  }
} finally {
  await browser?.close();
  await server.close();
}
