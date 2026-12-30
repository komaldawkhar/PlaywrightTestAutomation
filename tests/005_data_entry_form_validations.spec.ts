import {test, expect} from '@playwright/test';

const pageURL = 'https://sdetqa.vercel.app/autoplay.html';

test.describe('Data Entry Form Validation',()=>{

    test.beforeEach(async({page})=>{
        await page.goto(pageURL);
        await expect(page.getByText('AutoPlay')).toBeVisible();
    });

    //1. Page Load Validation
    test('1.Page Load Validation', async({page})=>{
        //1.Open the page and verify URL Loaded
        await expect(page).toHaveURL('https://sdetqa.vercel.app/autoplay')
        //2. Verify the autopplay heading is visible
        await expect(page.getByText('AutoPlay')).toBeVisible();

    });

    //2. Input Field Validations
    test('2.Input Fields Validation', async({page})=>{

        const nameField = page.getByLabel('Full name');
        const emailField = page.getByLabel('Email');
        const phoneField = page.getByLabel('Phone');
        const addressField=page.getByLabel('Address');

        //Full name field should be visible and enabled
        await expect(nameField).toBeVisible();
        await expect(nameField).toBeEnabled();

        //verify 'maxlength' attribute- should be 15
        await expect(nameField).toHaveAttribute('maxlength','15');

        //Enter and verify full name value
        await nameField.fill('John Canedy')
        await expect(nameField).toHaveValue('John Canedy');

        //Email field should be visible and accept a value
        await expect(emailField).toBeVisible();
        await emailField.fill('tester@example.com');
        await expect(emailField).toHaveValue('tester@example.com');

        //Phone field should be visible and accept a value
        await expect(phoneField).toBeVisible();
        await phoneField.fill('+91 1234567890');
        await expect(phoneField).toHaveValue('+91 1234567890');

        //Address field should be visible and accept a value
        await expect(addressField).toBeVisible();
        await addressField.fill('123 Main St, \n Mumbai, India');
        await expect(addressField).toHaveValue('123 Main St, \n Mumbai, India');
       
        await page.waitForTimeout(2000); //waiting for timeout
    })

    //3. Radio Button(Gender) Validations
    test('3. Radio button Validation', async({page})=>{
        const maleRadio = await page.getByLabel('Male',{exact:true});
        const femaleRadio = await page.getByLabel('Female',{exact:true});

        //Locate both radio buttons
        await expect(maleRadio).toBeVisible();
        await expect(femaleRadio).toBeVisible();

        //Select Female and Verify
        await femaleRadio.check();
        await expect(femaleRadio).toBeChecked();
        await expect(maleRadio).not.toBeChecked();

   })

  


});