import {test,expect} from "@playwright/test";
import path from 'path'




test.describe("Verification",()=>{

test.beforeAll(async()=>{
       console.log("File starting");
})

test.beforeEach(async({page})=>{
       //const page=await browser.newPage();
       console.log("test started");
       await page.goto("https://demo.automationtesting.in/FileDownload.html");
})

test("title",async({page})=>{

       // const filedownload=page.waitForEvent("download");

       await page.getByRole("link",{name:"Download"}).click();

       // const downloadvalue=await filedownload;

       // const filename=downloadvalue.suggestedFilename();

       // console.log(filename);

       // const downloadpath=path.join(process.cwd(),filename);

       // await downloadvalue.saveAs(downloadpath);

})

test("test2",async({page})=>{
      await expect(page.getByText("File Download Demo for Automation")).toHaveText("File Download Demo for Automation");
})



test.afterEach(async({page})=>{
        await page.waitForTimeout(3000);
        console.log("test end");
})

test.afterAll(async()=>{
       console.log("File end");
})

})