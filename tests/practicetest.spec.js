const{test, expect} = require('@playwright/test');
const { compose } = require('node:stream');


test ('practice playwright', async({browser})=>
{

const context=await browser.newContext();
const page=await context.newPage();
await page.goto ("https://rahulshettyacademy.com/client/#/auth/login");
await page.locator("#userEmail").fill('ksuresh18192@gmail.com');
await page.locator("#userPassword").fill('Suresh@1122');
await page.locator("[type='submit']").click();
 
console.log(await page.locator("#toast-container").textContent());
//await page.locator("[style*=pointer]").click();
 
//await page.locator("[type='firstname']").fill("Suresh");
//await page.locator("[type='lastname']").fill("kumar");
//await page.locator("[type='email']").fill("ksuresh18192@gmail.com");
//await page.locator("#userMobile").fill("9346468814");
//await page.locator("#userPassword").fill('Suresh@1122');
//await page.locator("#confirmPassword").fill('Suresh@1122');
//await page.locator("#login").click();
//await page.pause();

//console.log(await page.locator(".card-body b").first().textContent());
//console.log(await page.locator(".card-body b").nth(1).textContent());
//await page.waitForLoadState('networkidle');
await page.locator(".card-body b").first().waitFor();
//console.log(await page.locator(".card-body b").allTextContents());

//* Complete flow for adding a item to cart(End to End flow)
const products=await page.locator(".card-body");
const productname = 'ZARA COAT 3';
const titles=await page.locator(".card-body b").allTextContents();
console.log(titles);
const count=await products.count();
for( let i=0; i < count; i++)
{
if(await products.nth(i).locator("b").textContent() === productname)
{
    await products.nth(i).locator("text=Add To Cart").click();
    break;
}
}
//checking the cart details whether the item is visible
await page.locator("[routerlink*='cart']").click();
await page.locator("div li").first().waitFor();
const bool=await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
expect(bool).toBeTruthy();

await page.locator("text=Checkout").click();

//handling the auto suggestion that appears when we start entering text in the fields

await page.locator("[placeholder='Select Country']").pressSequentially("ind", {delay:100});
const dropdown=await page.locator(".ta-results");
await dropdown.waitFor(); 
const listcout= await dropdown.locator("button").count();
for (let i=0; i<listcout; i++)
{
    const text=await dropdown.locator("button").nth(i).textContent();
    if(text===" India")
    {
        await dropdown.locator("button").nth(i).click();
        break;
    }
}
await page.locator("input[value='4542 9931 9292 2293']").fill(" ");
await page.locator("input[value='4542 9931 9292 2293']").pressSequentially("123456789", {delay:200});


//handling the dropdown to select the month and time from the dropdown list
await page.locator("select.input.ddl").first().click();

await page.locator("select.input.ddl").first().selectOption("10");
await page.locator("select.input.ddl").last().selectOption("20");
await page.locator("(//input[@type='text'])[3]").pressSequentially("Suresh kumar",{delay:100});

await page.locator("[name='coupon']").pressSequentially("4128");
await page.locator("[type='submit']").click();

//checking whether the entered email is present at mirror place or above the email field
const email='ksuresh18192@gmail.com'
await expect(page.locator(" .user__name [type='text']").first()).toHaveText(email);
await page.locator(".btnn.action__submit.ng-star-inserted").click();

//checking wether we got a confirmation message or not
await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
const Feedback=await page.locator(".hero-primary").textContent();
console.log(Feedback);
const orderID=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();

console.log(orderID);

//checking the orders page
await page.locator("[routerlink*=myorders]").first().click();
await page.locator("tbody").waitFor();
const rows=await page.locator("tbody tr");
for(let i=0; i<await rows.count(); i++)
{
const rowOrderid= await rows.nth(i).locator("th").textContent();
if(orderID.includes(rowOrderid))
{
    await rows.nth(i).locator("button").first().click();
    break;
}
}
const orderdetails=await page.locator(".col-text").textContent();
expect(orderID.includes(orderdetails)).toBeTruthy();


});