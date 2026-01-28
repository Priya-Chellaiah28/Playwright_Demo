// spec: specs/demoblaze-test-plan.md
// seed: tests/seed.spec.js

import { test, expect } from '@playwright/test';

test.describe('Shopping Cart - Add to Cart', () => {
  test('Add single product to cart from product detail page', async ({ page }) => {
    // 1. Navigate to https://demoblaze.com/
    await page.goto('https://demoblaze.com/');

    // 2. Click on a product from the product list (e.g., 'Samsung galaxy s6')
    await page.getByRole('link', { name: 'Samsung galaxy s6' }).click();

    // 3. Verify the product detail page loads showing product name, price, description
    await expect(page.getByRole('heading', { name: 'Samsung galaxy s6', level: 2 })).toBeVisible();
    await expect(page.getByRole('heading', { name: '$360 *includes tax', level: 3 })).toBeVisible();
    await expect(page.getByText(/The Samsung Galaxy S6 is powered by/)).toBeVisible();

    // 4. Click the 'Add to cart' button
    const addToCartLink = page.getByRole('link', { name: 'Add to cart' });
    await expect(addToCartLink).toBeVisible();
    
    // Set up promise to handle dialog before clicking
    const dialogPromise = page.waitForEvent('dialog');
    await addToCartLink.click();
    
    // 5. Handle the alert/confirmation message that appears
    const dialog = await dialogPromise;
    expect(dialog.message()).toContain('Product added');
    await dialog.accept();

    // 6. Navigate to the Cart page by clicking the 'Cart' link in the navigation
    await page.getByRole('link', { name: 'Cart', exact: true }).click();

    // 7. Verify the product appears in the cart with the correct name and price
    const cartTable = page.locator('table');
    await expect(cartTable).toBeVisible();
    
    // Verify product name is in the cart
    await expect(cartTable.getByRole('cell', { name: 'Samsung galaxy s6' })).toBeVisible();
    
    // Verify product price is in the cart
    await expect(cartTable.getByRole('cell', { name: '360' })).toBeVisible();
    
    // Verify the cart table has the expected columns (Pic, Title, Price, x)
    await expect(page.getByRole('columnheader', { name: 'Pic' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Title' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'Price' })).toBeVisible();
    await expect(page.getByRole('columnheader', { name: 'x' })).toBeVisible();
  });
});
