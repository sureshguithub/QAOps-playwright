import{test, expect} from '@playwright/test';
import { count } from 'node:console';

test("practiceasg", async({page})=>
{

await page.goto("http://eventhub.rahulshettyacademy.com/login")

const username=page.getByPlaceholder("you@email.com")
const password=page.locator("input#password") 
const signIn=page.locator("button#login-btn");
await username.fill("suresh1234@gmail.com");
await password.fill("1234567")
await signIn.click();
const errormessage=await page.getByText("Invalid email or password");
console.log(errormessage);
await expect(errormessage).toBeVisible();
await expect(errormessage).toBeHidden({timeout:10000});
await page.getByText("Register").click();
await page.getByPlaceholder("you@email.com").pressSequentially("suresh1122@gmail.com");
await page.locator("input#register-password").pressSequentially("Suresh@1122");
await page.getByPlaceholder("Repeat your password").pressSequentially("Suresh@1122");
await page.locator("button#register-btn").click();
const errormessage1=await page.getByText("Email already registered");
console.log(errormessage1);
await expect(errormessage1).toBeVisible();
await expect(errormessage1).toBeHidden({timeout:10000});
await page.getByText("Sign in").click();
await username.pressSequentially("suresh1122@gmail.com");
await password.pressSequentially("Suresh@1122");
await signIn.click();

await page.getByText("Admin").click;
await page.getByText("Manage Events").click();

await page.locator("input#event-title-input").fill("Sureshmovies");
await page.getByPlaceholder("Describe the event…").pressSequentially("Suresh is created a event for the playwright practice purposes");
await page.locator("select#category").selectOption("Festival");
await page.getByPlaceholder("e.g. Bangalore").fill("Hyderabad");
await page.getByPlaceholder("Venue name & address").fill("409/Madhapur/70mm threater, Pin - 55555");

//await page.locator('input[id="event-date-&-time"]').click();
const datefield=page.locator('input[id="event-date-&-time"]');
await datefield.pressSequentially("10-10-2026");
await page.keyboard.press('ArrowRight');
await datefield.pressSequentially("10:30");
await page.getByPlaceholder("0.00").fill("500");
await page.locator('input[id="total-seats"]').fill("200");

await page.locator("button#add-event-btn").click();

const success=await page.getByText("Event Created!");
const message= await success.textContent();
await expect(success).toBeVisible();
console.log(message);
await expect(success).toBeHidden();
await page.locator('[id="nav-events"]').click();
await page.waitForLoadState("networkidle");
console.log('Is first card visible', await page.locator('[id="event-card"]').first().isVisible());

const Events= await page.locator('[id="event-card"]');
const Eventname='Sureshmovies'
const titles=await Events.allTextContents();
console.log(titles);

const count= await Events.count();

for(let i=0;i<count;i++)
{
    if(await Events.nth(i).locator("a").textContent()===Eventname)
            {
     await Events.nth(i).locator('[id="book-now-btn"]').click();    
       break;
}
}


});