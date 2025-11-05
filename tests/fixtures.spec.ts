import { test, expect,chromium } from '@playwright/test';

test('sign button is visible', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    // TODO: replace with your app URL
    await page.goto('https://binaryville.com/account');

    // Locator that matches "Sign" or "Sign in" (case-insensitive)
    const signButton = page.getByRole('button', { name: 'Sign in' });

    // Alternative selectors:
    // const signButton = page.locator('button:has-text("Sign")');
    // const signButton = page.locator('#sign-button');

    await expect(signButton).toBeVisible();
    await browser.close();
});
