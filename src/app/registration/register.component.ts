import { Component, OnInit } from "@angular/core";
import { User } from "../model/user";
import { Router } from "@angular/router";
import { RegisterService } from "../services/register.service";
import { DeviceService } from "../services/device.service";

@Component({
    selector: 'app-register',
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
    
    constructor(
        private registerService: RegisterService,
        private router: Router,
        private deviceService: DeviceService
    ) {}

    fullName = '';
    userName = '';
    email = '';
    password = '';
    birthdate = '';
    user: User | any={};

    isMobile = false;
    
    ngOnInit(): void {
        this.isMobile = this.deviceService.isWebView();
    }

    isDarkMode = false;

    onSubmit() {
        console.log('Fullname:', this.fullName);
        console.log('Username:', this.userName);
        console.log('email:', this.email);
        console.log('Password:', this.password);
        console.log('Birthdate:', this.birthdate);

        this.user.fullName = this.fullName;
        this.user.userName = this.userName;
        this.user.email = this.email;
        this.user.password = this.password;
        this.user.birthdate = this.birthdate;

        this.registerService.registerUser(this.user).subscribe(data => {

        })

    }

    toLoginPage(){
        this.router.navigate(['/login']);
    }

    toggleTheme(){
        this.isDarkMode = !this.isDarkMode;
    }

}