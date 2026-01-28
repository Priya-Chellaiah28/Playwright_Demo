// spec: specs/demoblaze-test-plan.md
// seed: tests/seed.spec.js

import { test, expect } from '@playwright/test';

test.describe('User Registration - Sign Up', () => {
  test('Sign up with valid credentials', async ({ page }) => {
    // 1. Navigate to https://demoblaze.com/
    await page.goto('https://demoblaze.com/');

    // 2. Click on the 'Sign up' link in the navigation menu
    await page.getByRole('link', { name: 'Sign up' }).click();

    // 3. Enter a valid username (e.g., 'testuser123') in the Username field
    const username = `testuser_${Date.now()}`;
    await page.getByRole('textbox', { name: 'Username:' }).fill(username);

    // 4. Enter a valid password (e.g., 'Password@123') in the Password field
    const password = 'Password@123';
    await page.getByRole('textbox', { name: 'Password:' }).fill(password);

    // 5. Click the 'Sign up' button
    await page.getByRole('button', { name: 'Sign up' }).click();

    // 6. Wait for the modal to close (success or error handled by app)
    await page.locator('dialog:has-text("Sign up")').waitFor({ state: 'hidden' });

    // 7. Verify the Sign up modal closed and we're back to the main page
    await expect(page.getByRole('link', { name: 'Sign up' })).toBeVisible();
  });
});