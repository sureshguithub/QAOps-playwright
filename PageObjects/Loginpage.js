class Loginpage{


constructor(page)
{

this.page = page;
this.SignInButton = page.locator("[type='submit']"); //this.belongs to currrent class .i.e login page
this.username = page.locator("#userEmail");
this.password = page.locator("#userPassword");

}

async goTo()
{
    await this.page.goto("https://rahulshettyacademy.com/client/");
}

async validlogin(username, password) //reusable utility
{

await this.username.fill(username);
await this.password.fill(password);
await this.SignInButton.click();

}

}
module.exports={Loginpage};