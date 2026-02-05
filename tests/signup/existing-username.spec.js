// spec: specs/demoblaze-auth-cart-test-plan.md
// seed: tests/seed.spec.js

import { test, expect } from '@playwright/test';

test.describe('Authentication (Sign up / Sign in)', () => {
  test('Sign up — existing username (negative)', async ({ page }) => {
    // 1. Open https://demoblaze.com/.
    await page.goto('https://demoblaze.com/');

    // 2. Click 'Sign up'.
    await page.getByRole('link', { name: 'Sign up' }).click();

    // 3. Enter a known existing username and a valid password.
    // Create the baseline user first to ensure it exists.
    const username = `e2e_dupuser_${Date.now()}`;
    const password = 'DupP@ssw0rd!';
    await page.getByRole('textbox', { name: 'Username:' }).fill(username);
    await page.getByRole('textbox', { name: 'Password:' }).fill(password);

    // 4. Click 'Sign up'. Handle alert for creation (could be success or already exists).
    const [createDialog] = await Promise.all([
      page.waitForEvent('dialog'),
      page.getByRole('button', { name: 'Sign up' }).click(),
    ]);
    // Accept any creation related dialog.
    await createDialog.accept();

    // 5. Attempt to sign up again with the same username and capture the duplicate alert.
    await page.getByRole('link', { name: 'Sign up' }).click();
    await page.getByRole('textbox', { name: 'Username:' }).fill(username);
    await page.getByRole('textbox', { name: 'Password:' }).fill(password);

    const [dupDialog] = await Promise.all([
      page.waitForEvent('dialog'),
      page.getByRole('button', { name: 'Sign up' }).click(),
    ]);

    // Assert the alert indicates an existing user.
    expect(dupDialog.message()).toMatch(/already exist/i);
    await dupDialog.accept();

    // Close the sign up modal if visible.
    const signupDialog = page.getByRole('dialog', { name: 'Sign up' });
    if (await signupDialog.isVisible()) {
      await signupDialog.getByRole('button', { name: 'Close' }).click();
    }
  });
});
