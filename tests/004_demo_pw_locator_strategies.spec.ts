import {test,expect} from '@playwright/test'

test("Playwright Locators",async({page})=>{
 await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app.html")

 const projectsLinks= page.getByRole('link',{name:'Projects'})
 await expect(projectsLinks).toBeVisible()

 const signInButton =page.getByRole('button',{name:'Sign In'})
 await expect(signInButton).toBeVisible()
 await signInButton.click()

//getByText() - use for non-interactive elements like div, span, p, h1-h6, etc

const WelcomeText = page.getByText('Production Ready')
await expect(WelcomeText).toBeVisible()
 
})