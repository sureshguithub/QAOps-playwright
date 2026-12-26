const {test, expect} = require('@playwright/test');
const {Loginpage}= require('../PageObjects/Loginpage');
const {dashboardpage} = require('../PageObjects/dashboardpage');


test('POM', async({page})=>{

const username="ksuresh18192@gmail.com"
const password="Suresh@1122"
const productname ="ZARA COAT 3"
const loginpage= new Loginpage(page);
await loginpage.goTo();
await loginpage.validlogin(username, password);
const dashboard = new dashboardpage(page);
await dashboard.searchproduct(productname);
console.log(productname);
await dashboard.navigatetocart();

});