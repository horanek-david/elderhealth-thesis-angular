import { Component, OnInit } from "@angular/core";
import { AuthService } from "../services/auth.service";
import { loginUser } from "../model/loginUser";
import { Router } from "@angular/router";

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
    
    constructor(
        private authService: AuthService,
        private router: Router,
    ) {}
    
    ngOnInit(): void {
       
    }

    isDarkMode = false;

    userName = '';
    password = '';
    user: loginUser | any={};

    onSubmit() {
        console.log('User:', this.userName);
        console.log('Password:', this.password);

        this.user.userName = this.userName;
        this.user.password = this.password;

        this.authService.loginUser(this.user).subscribe(data => {
            if(data != null){
                this.router.navigate(['/home']);
            }
        })
    }

    toRegisterPage(){
        this.router.navigate(['/register']);
    }

    toggleTheme(){
        this.isDarkMode = !this.isDarkMode;
    }

}