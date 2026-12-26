const {test, expect, request}= require('@playwright/test');
const loginpayload = {userEmail: "ksuresh18192@gmail.com", userPassword: "Suresh@1122"};
const orderpayload={orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}

let token;
let orderID;
test.beforeAll( async() =>
{
const apicontext=await request.newContext();
const loginresponse=await apicontext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
    {
        data : loginpayload
    });

    expect(loginresponse.ok()).toBeTruthy();
const loginresponsejson=await loginresponse.json();
token=loginresponsejson.token;
console.log(token);

const orderresponse=await apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", 
{
data : orderpayload,
headers :{
'authorization':token, 'contenttype':'application/json'
}
})

const orderresponsejson=await orderresponse.json();
orderID = orderresponsejson.orders[0];
});

test('apipractise', async({page})=>
{

page.addInitScript(value=>
    {
    window.localStorage.setItem('token', value)
}, token);

await page.goto ("https://rahulshettyacademy.com/client/#/auth/login");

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