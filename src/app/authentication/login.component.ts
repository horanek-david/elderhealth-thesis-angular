import { Component, OnInit } from "@angular/core";
import { AuthService } from "../services/auth.service";
import { User } from "../model/user";

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
    
    constructor(
        private authService: AuthService,
    ) {}
    
    ngOnInit(): void {
       
    }

    userName = '';
    password = '';
    user: User | any={};

    onSubmit() {
        console.log('User:', this.userName);
        console.log('Password:', this.password);

        this.user.userName = this.userName;
        this.user.password = this.password;

        this.authService.loginUser(this.user).subscribe(data => {
        })
    }

}