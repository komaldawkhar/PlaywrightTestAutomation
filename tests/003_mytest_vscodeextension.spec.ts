import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await expect(page.locator('.nivo-imageLink').first()).toBeVisible();
  await page.getByRole('link', { name: 'Register' }).click();
  await expect(page.locator('h1')).toContainText('Register');
  await expect(page.getByRole('radio', { name: 'Female' })).not.toBeChecked();
  await expect(page.locator('body')).toMatchAriaSnapshot(`
    - list:
      - listitem:
        - link "Books":
          - /url: /books
      - listitem:
        - link "Computers":
          - /url: /computers
      - listitem:
        - link "Electronics":
          - /url: /electronics
      - listitem:
        - link "Apparel & Shoes":
          - /url: /apparel-shoes
      - listitem:
        - link "Digital downloads":
          - /url: /digital-downloads
      - listitem:
        - link "Jewelry":
          - /url: /jewelry
      - listitem:
        - link "Gift Cards":
          - /url: /gift-cards
    `);
});