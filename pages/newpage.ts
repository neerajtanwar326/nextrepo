import {Page,Locator} from "@playwright/test"
import data from "../testdata/register.json"


 class LoginPage{

    page:Page;
    username :Locator;
    password :Locator;
    loginbutton :Locator;

    constructor (page:Page){
        this.page =page;
        this.username = page.locator("#user-name");
        this.password = page.locator("#password");
        this.loginbutton = page.locator("#login-button")

    }
    async loginMethods(url:string,username:string,password:string){
        await this.page.goto(url);
        await this.username.fill("standard_user");
        await this.password.fill("secret_sauce");
        await this.loginbutton.click();
    }
}
export default LoginPage;


class Reg{
    page:Page;
    Firstname:Locator;
    Lastname:Locator;
    Email:Locator;
    Gender:Locator;
    Mob:Locator;
    Dob:Locator;
    Year:Locator;
    Month:Locator;
    Date:Locator;
    Subject:Locator;
    Sports:Locator;
    Reading:Locator;
    File:Locator;
    CurrentAdd:Locator;
    State:Locator;
    City:Locator;
    Submit:Locator;
<<<<<<< HEAD
    assertion:Locator;
=======
    assertion :Locator;
>>>>>>> 50a90c2a6ebd4f3b893bc226bd0b85844ccaff07

    constructor(page:Page){
        this.page= page;
        this.Firstname =  page.locator("#firstName");
        this.Lastname= page.locator("#lastName");
        this.Email= page.locator("#userEmail");
        this.Gender =page.getByText(data.gender,{exact:true});
        this.Mob =page.locator("#userNumber");
        this.Dob= page.locator("#dateOfBirthInput");
        this.Year= page.locator(".react-datepicker__year-select");
        this.Month =page.locator(".react-datepicker__month-select");
        this.Date= page.locator(".react-datepicker__day");
        this.Subject=page.locator("#subjectsInput");
        this.Sports= page.locator("#hobbies-checkbox-1");
        this.Reading =page.locator("#hobbies-checkbox-2");
        this.File=page.locator("#uploadPicture");
        this.CurrentAdd= page.locator("#currentAddress");
        this.State= page.locator("#state");
        this.City= page.locator("#city");
        this.Submit = page.locator("#submit");
        this.assertion = page.locator(".app_logo");
       

    }     

    async getUrl(url:string){
        await this.page.goto(url)
    }

    async Details(fname:string,lname:string,email:string){
        await this.Firstname.fill(fname);
        await this.Lastname.fill(lname);
        await this.Email.fill(email);
    }

    async GenderM(){
        await this.Gender.check();
    }
   
    async Mobile(phone:string){
        await this.Mob.fill(phone);
    }

    async DateofBirth(year:string,month:string){
        await this.Dob.click();
        await this.Year.selectOption({label:year});
        await this.Month.selectOption({label:month});
        await this.Date.first().click();

    }
  
    async SelectSub(sub:string){
        await this.Subject.fill(sub);
        await this.page.keyboard.press("Enter");
    } 

    async H(hobbies:string[]){
        for (let hobby of hobbies){
            if(hobby==="Sports"){
                await this.Sports.click();

            }
            else if(hobby==="Reading"){
                await this.Reading.click();
            }
        }
    }

    async UpFile(ufile:string){
        await this.File.setInputFiles(ufile)
    }

    async CAdd(add:string){
        await this.CurrentAdd.fill(add);
    }

    async StateandCity(st:string,ci:string){
        await this.State.click();
        await this.page.getByText(st).click();

        await this.City.click();
        await this.page.getByText(ci).click();
    }

    async Submitform(){
        await this.Submit.click();
    }
}

export default Reg