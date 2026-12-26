const {test, expect} = require('@playwright/test');
const { toNamespacedPath } = require('node:path');

test('Browser context test', async({browser})=>
{
const context=await browser.newContext();
const page=await context.newPage();
const username = page.locator("#username");
const signin = page.locator("#signInBtn");
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

console.log(await page.title());
await username.fill('rahulshettyacademysd')
await page.locator("[type='password']").fill('Learning@830$3mK2')
await signin.click();
console. log(await page.locator("[style*='block']").textContent());
await username.fill("");
await username.fill("rahulshettyacademy");
await signin.click();

const cardtitles = page.locator(".card-body a");

console.log(await cardtitles.first().textContent());
console.log(await cardtitles.nth(1).textContent());
console.log(await cardtitles.nth(2).textContent());
console.log(await cardtitles.nth(3).textContent());

const alltitles= await cardtitles.allTextContents();
console.log (alltitles);

});

test('UI Constrolls', async({page})=>
{
    //dropdown controll
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const dropdown=page.locator("select.form-control");
await dropdown.selectOption("consult");
await page.locator(".checkmark").last().click();
await page.locator("#okayBtn").click();
//await page.pause();

//radio button controll
console.log(await page.locator(".checkmark").last().isChecked());
await expect(page.locator(".checkmark").last()).toBeChecked();

//checkboxes control
await page.locator("#terms").click();
await expect(page.locator("#terms")).toBeChecked();
await page.locator("#terms").uncheck();
expect(await page.locator("#terms").isChecked()).toBeFalsy();

//to access blinking texts/links on the page
const Doclink=page.locator("[href*='documents-request']");

await expect(Doclink).toHaveAttribute("class", "blinkingText");
})
//child windows handles


test('child windows handles', async({browser})=>
{
const context=await browser.newContext();
const page= await context.newPage();
const username = page.locator("#username");
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const Doclink=page.locator("[href*='documents-request']");

const [newPage]= await Promise.all([
context.waitForEvent('page'),
Doclink.click(),
])
const text = await newPage.locator(".red").textContent();
console.log(text);

//fetching any link/email address or domain id from a link/text
const arraytext=text.split("@");
const domain= arraytext[1].split(" ")[0]
console.log(domain);

//enter the fetched id in the user name
await page.locator("#username").fill(domain);
await page.pause();
console.log(await page.locator("#username").textContent());
})

