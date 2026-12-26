import{test, expect} from '@playwright/test';

test('playwright special locators', async({page}) =>

    {
await page.goto("https://rahulshettyacademy.com/angularpractice/");
await page.getByLabel("Check me out if you Love IceCreams!").click(); //.check()
await page.getByLabel("Employed").check(); //.click();
await page.getByLabel("Gender").selectOption("Male");
await page.getByPlaceholder("Password").fill("12345678");
await page.getByRole("button", {name: 'Submit'}).click();
await page.getByText("Success! The Form has been submitted successfully!.").isVisible();

//adding assertion : 5 seconds default timeout  for expect
await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout:10000});
await page.getByRole("Link", {name: 'Shop'}).click();
await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click()
        
})