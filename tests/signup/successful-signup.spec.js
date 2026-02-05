// spec: specs/demoblaze-auth-cart-test-plan.md
// seed: tests/seed.spec.js

import { test, expect } from '@playwright/test';

test.describe('Authentication (Sign up / Sign in)', () => {
  test('Sign up — successful (happy path)', async ({ page }) => {
    // 1. Start with a fresh browser session (clear cookies, localStorage).
    await page.context().clearCookies();

    // 2. Open https://demoblaze.com/.
    await page.goto('https://demoblaze.com/');

    // 3. Click the 'Sign up' link in the top navigation.
    await page.getByRole('link', { name: 'Sign up' }).click();
    // Wait for the sign up modal to become visible before interacting with inputs
    await expect(page.getByRole('dialog', { name: 'Sign up' })).toBeVisible();

    // 4. In the 'Sign up' modal, set Username to a unique value and Password to a valid password.
    const username = `e2e_user_${Date.now()}`;
    const password = 'P@ssw0rd!123';
    await page.getByRole('textbox', { name: 'Username:' }).fill(username);
    await page.getByRole('textbox', { name: 'Password:' }).fill(password);

    // 5. Click the 'Sign up' button.
    // 6. Handle the alert and assert that the alert text indicates success.
    const [dialog] = await Promise.all([
      page.waitForEvent('dialog'),
      page.getByRole('button', { name: 'Sign up' }).click(),
    ]);
    expect(dialog.message()).toMatch(/sign up|success/i);
    await dialog.accept();

    // 7. Close the modal if still visible.
    const signupDialog = page.getByRole('dialog', { name: 'Sign up' });
    if (await signupDialog.isVisible()) {
      const closeBtn = signupDialog.getByLabel('Close');
      // Wait for either the close button to be visible and clickable, or for the dialog to be hidden (in case it closes itself)
      await Promise.race([
        (async () => { await expect(closeBtn).toBeVisible({ timeout: 5000 }); await closeBtn.click(); })(),
        (async () => { await expect(signupDialog).toBeHidden({ timeout: 5000 }); })(),
      ]);
      // Final guard: ensure modal is hidden before continuing
      await expect(signupDialog).toBeHidden();
    }

    // 8. Attempt to Log in using the same credentials and assert the UI is authenticated.
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill(username);
    await page.locator('#loginpassword').fill(password);
    await Promise.all([
      page.getByRole('button', { name: 'Log in' }).click(),
      // Wait for the nav to show the welcome message for the user
      page.waitForSelector(`text=Welcome ${username}`),
    ]);
    await expect(page.getByText(`Welcome ${username}`)).toBeVisible();
  });
});
