import {test, expect} from "@playwright/test"

test('UI', async({page})=>
{
await page.goto("https://google.com");
expect(await page.screenshot()).toMatchSnapshot('landing.png');

});
