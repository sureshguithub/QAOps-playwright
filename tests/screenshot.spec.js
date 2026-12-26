import {test, expect} from '@playwright/test'

test("morevalidations", async({page})=>
{

await page.goto("https://rahulshettyacademy.com/Automationpractice");
//await page.goto("https://www.google.com");

//Navigating back and farward urls
//await page.goBack();
//await page.goForward();
//await page.goBack();

//validation hide and show actions
await expect(page.locator("#displayed-text")).toBeVisible();
await page.locator("#displayed-text").screenshot({path:'partialscreenshot.png'});
await page.locator("#hide-textbox").click();
await page.screenshot({path: 'screenshot.png'})
await expect(page.locator("#displayed-text")).toBeHidden();

//Validation alert popups
await page.locator("#confirmbtn").click();
//***page.on('dialog', dialog=>dialog.accept()); // this will close/accept all the alert that are triggers on the page. To decline the alerts user "dialog.dismiss()"

// handling hover state
await page.locator("#mousehover").hover();
//handling iframes

const framepage=await page.frameLocator("#courses-iframe");
await framepage.locator("li a[href*='lifetime-access']:visible").click(); // when two elements matching and if second one is invisible use this, if need invisible text, use invisible

//fetch the number or word from a sentance
const text=await framepage.locator(".text h2").textContent();
console.log(text.split(" ")[1]);

})