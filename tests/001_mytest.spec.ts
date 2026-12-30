import{test, expect} from '@playwright/test';

test("Verify Title",async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");
    await expect(page).toHaveTitle("Demo Web Shop");
    
})