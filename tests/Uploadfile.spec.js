const {test, expetct} = require('@playwright/test')


test('upload', async({page})=>

{

    await page.goto("https:rahulshettyacademy.com/upload-download-test/index.html");
    const downloadpromise=await page.waitForEvent('download');
    await page.locator("#downloadButton").click();
    


})