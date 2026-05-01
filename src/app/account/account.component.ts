import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { Router } from "@angular/router";
import { DeviceService } from "../services/device.service";
import { UserMedicineInStockService } from "../services/usermedicineinstock.service";
import { UserInstock } from "../model/userInstock";

@Component({
    selector: 'app-account',
    templateUrl: './account.component.html',
    styleUrls: ['./account.component.css']
})
export class AccountComponent implements OnInit {
    
    constructor(
        private router: Router,
        private userMedicineInStock: UserMedicineInStockService,
        private deviceService: DeviceService
    ) {}
    
    p:number = 1;
    isMobile = false;
    instocks: UserInstock[] = [];

    ngOnInit(): void {
        this.getInstockList();
        this.isMobile = this.deviceService.isWebView();
    }

    getInstockList(){
        this.userMedicineInStock.getInstockOfUser().subscribe(data => {
            this.instocks = data;
            console.log(this.instocks);
        })
    }

    isDarkMode = false;
    toggleTheme(){
        this.isDarkMode = !this.isDarkMode;
    }

    decideInstockIcon(amount: number){
        if (amount > 0) {
            return 'assets/icons/arrow_up.png';
        }
        return 'assets/icons/arrow_down.png';
    }

    calendarPage(){
        this.router.navigate(['/schedule']);
    }

    medicinesPage(){
        this.router.navigate(['/medicines']);
    }

    homePage(){
        this.router.navigate(['/home']);
    }

    accountPage(){
        this.router.navigate(['/account']);
    }

    logout(){
        localStorage.clear();
        this.router.navigate(['/login']);
    }

}