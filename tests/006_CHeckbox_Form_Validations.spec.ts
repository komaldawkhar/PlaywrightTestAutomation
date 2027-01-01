import {test,expect} from '@playwright/test';

const pageURL = 'https://sdetqa.vercel.app/autoplay.html';

test.describe('Data Entry Form Validation',()=>{

    test.beforeEach(async({page})=>{
        await page.goto(pageURL);
        await expect(page.getByText('AutoPlay')).toBeVisible();
    });

    //4. Checkbox Validations
    test('4. Checkbox Validation', async({page})=>{
        //select Sunday
        //const sundayCheckbox = page.getByLabel('Sun');
        //await sundayCheckbox.check() //check checkbox
        //sundayCheckbox.setChecked(true) //true - check
       // sundayCheckbox.setChecked(false) //false - unchecked
        
       //select all checkboxes(Mon-Sun)
       const allDays = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

       //with Map
       const allCheckboxes = allDays.map((day)=>
        {
         return page.getByLabel(day)
        })

       for(const checkbox of allCheckboxes){
        await checkbox.check()
        await expect(checkbox).toBeChecked() //assertion
        }

        //without using map(prefer loop)
        for(const day of allDays)
            {
                const checkbox = page.getByLabel(day)
                await checkbox.check()
                await expect(checkbox).toBeChecked();
            }        

            //Uncheck Fri, Sat, Sun and Verify
            for(const day of ['Fri','Sat','Sun'])
            {
                const checkbox = page.getByLabel(day)
                await checkbox.uncheck()
                await expect(checkbox).not.toBeChecked()
            }

        //Toggle all chechboxes Checked->Unchecked, unchecked->checked
        for(const day of allDays)
        {
            const checkbox = page.getByLabel(day)
            if(await checkbox.isChecked())
            {
                await checkbox.uncheck()
                await expect(checkbox).not.toBeChecked()
            }
            else
            {
                await checkbox.check()
                await expect(checkbox).toBeChecked()
            }
        }

        //select checkboxes using index(1,3,6 -> Tue, Thu, Sun)
        //Only those indexes should be checked
        const indexes = [1,3,6]
        for(const i of indexes)
        {
            await allCheckboxes[i].check()
            await expect(allCheckboxes[i]).toBeChecked()
        }

         //select checkbox with label "Fri"
        const fridayCheckbox = page.getByLabel('Fri')
        await fridayCheckbox.check()
        await expect(fridayCheckbox).toBeChecked()
    })

    test('5. Submit button validation', async({page})=>
    {
        const submitbutton = page.getByRole('button',{name:'Submit'}).first() //capture first submit button
        await expect(submitbutton).toBeVisible()
        await submitbutton.click()
        await expect(submitbutton).toBeEnabled()
    })

    //Additional test(field level functional validations)
    //Leave all fields empty and click submit
    test('6. Empty form submission should show validation message',async({page})=>
    {
        const nameField = page.getByLabel('Full name');
        const emailField = page.getByLabel('Email');
        const phoneField = page.getByLabel('Phone');
        const addressField = page.getByLabel('Address');
        const submitButton = page.getByRole('button',{name:'Submit'}).first();
        const errorMessage = page.locator('#formErrors');

        await nameField.fill('');
        await emailField.fill('');
        await phoneField.fill('');
        await addressField.fill('');

        await submitButton.click();

        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toContainText('Please fix the following:');



    })

   
});