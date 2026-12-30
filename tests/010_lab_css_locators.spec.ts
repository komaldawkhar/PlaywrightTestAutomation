import {test, expect} from '@playwright/test';

/* App URL: https://demowebshop.tricentis.com/
  Test 1: Open Application
  Test 2: Verify Logo Visibility
  Test 3: Find Products containing "computer"
  Test 4: Print Products details: first, nth & last
  Test 5: Find products starting with "/build"
  Test 6: Verify Register link visible
  Test 7: Verify last Social Media Link - should be 'Google+'
  Test 8: Verify second Media Link - should be 'Twitter' */

  test.describe('CSS Locators - Lab',()=>{
    
    const baseURL = 'https://demowebshop.tricentis.com/';

    //this runs before each test to open the application
    test.beforeEach(async({page})=>{
      await page.goto(baseURL);
    });

    test.afterEach(async({page})=>{
        await page.close();
    })

    //Test 1: Open Application
    test('Test 1: Open Application', async({page})=> {
        await expect(page).toHaveURL(baseURL);
    });

    //Test 2: Verify Logo Visibility
    test('Test 2: Verify Logo Visibility',async({page})=>{
      const logo = page.locator('img[alt="Tricentis Demo Web Shop"]');
      await expect(logo).toBeVisible();
    })

    //Test 3: Find Products containing "computer"
    test('Test 3: Find Products containing "computer"',async({page})=>{
      const products = page.locator('h2 > a[href*="computer"]');
      const count: number = await products.count();
      expect(count).toBeGreaterThan(0)
    })

   //Test 4: Print Product Details 
   test('Test 4: Print Product Details',async({page})=>{
    const products = page.locator('h2 > a[href*="computer"]');
    
    console.log("First Product:",products.first().textContent());
    console.log("Second Product:",products.nth(2).textContent());
    console.log("Last Product:",products.last().textContent());
   })

   //Test 5: Find products starting with "/build"
   test('Test 5: Find products starting with "/build"',async({page})=>{
   const buildingProducts = page.locator('h2 > a[href*="/build"]');
   const count: number = await buildingProducts.count();
    expect(count).toBeGreaterThan(0);

   })

    //Test 6: Verify Register link visible
   test('Test 6: verify Register link visible',async({page})=>{
    const registerLink = page.locator('a[href="/register"]');
    await expect(registerLink).toBeVisible();
   })

   //Test 7: Verify last Social Media Link - should be 'Google+'
   test('Test 7: Verify last Social Media Link - should be "Google+"',async({page})=>{
     const lastLinkText: string = await page.locator('.follow-us ul li:last-child').innerText();
     
     expect(lastLinkText).toBe('Google+');

   })

   //Test 8: Verify second Media Link - should be 'Twitter'
   test('Test 8: Verify second Social Media Link - should be "Twitter"',async({page})=>{
    const secondLinkText: string = await page.locator('.follow-us ul li:nth-child(2)').innerText();
    expect(secondLinkText).toBe('Twitter');
   })

})