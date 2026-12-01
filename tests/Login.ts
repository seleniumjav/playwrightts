import { Locator, Page } from "@playwright/test";


export class Loginpage{
    page:Page;
    myaccount:Locator;
    login:Locator;
    email:Locator;
    password:Locator;
    loginbtn:Locator;

    constructor(page:Page){
        this.page=page;
        this.myaccount=page.getByTitle("My Account");
        this.login=page.getByRole("link",{name:"Login"});
        this.email=page.getByPlaceholder("E-Mail Address");
        this.password=page.getByPlaceholder("Password");
        this.loginbtn=page.getByRole("button",{name:"Login"});
    }

    async openurl(url:any){
        await this.page.goto(url)
    }
    async openlogin(){
        await this.myaccount.click();
        await this.login.click();
    }
    async parameters(emailval:string,passwordval:string){
        await this.email.fill(emailval);
        await this.password.fill(passwordval)
    }
    async clicklogin(){
        await this.loginbtn.click();
    }


}