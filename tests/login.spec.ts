import {test,expect} from '@playwright/test'


test("Login",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    page.once("dialog",async(dialog)=>{
        console.log(dialog.message());
        await page.waitForTimeout(3000);
        await dialog.accept("hello");
    })
    await page.getByRole("button",{name:"Click for JS Prompt"}).click();
    expect(page.locator("#result")).toHaveText("You entered: hello");
    await page.waitForTimeout(3000);
})

test("Login1",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    page.once("dialog",async(dialog)=>{
        console.log(dialog.message());
        await page.waitForTimeout(3000);
        await dialog.accept("hello");
    })
    await page.getByRole("button",{name:"Click for JS Prompt"}).click();
    expect(page.locator("#result")).toHaveText("You entered: hello");
    await page.waitForTimeout(3000);
})
