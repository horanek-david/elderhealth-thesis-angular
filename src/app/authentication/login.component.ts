import { Component, OnInit } from "@angular/core";
import { AuthService } from "../services/auth.service";
import { loginUser } from "../model/loginUser";
import { Router } from "@angular/router";
import { DeviceService } from "../services/device.service";

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
    
    constructor(
        private authService: AuthService,
        private router: Router,
        private deviceService: DeviceService
    ) {}
    
    ngOnInit(): void {
        this.isMobile = this.deviceService.isWebView();
    }

    isDarkMode = false;

    userName = '';
    password = '';
    user: loginUser | any={};
    text = ''
    showMessage = false;
    isError = false;

    isMobile = false;

    onSubmit() {
        console.log('User:', this.userName);
        console.log('Password:', this.password);

        this.user.userName = this.userName;
        this.user.password = this.password;

        this.authService.loginUser(this.user).subscribe(
            {
                next: (data) => {
                    if(data != null){
                    this.router.navigate(['/home']);
                    }
                },
                error: (err) => {
                    this.text = 'Hiba: Felhasználónév vagy jelszó helytelen!';
                    this.showMessage = true;
                    this.isError = true;
                }
            }
        );
    }

    toRegisterPage(){
        this.router.navigate(['/register']);
    }

    toggleTheme(){
        this.isDarkMode = !this.isDarkMode;
    }

}