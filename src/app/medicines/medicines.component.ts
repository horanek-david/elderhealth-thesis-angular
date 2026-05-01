import { Component, OnInit } from "@angular/core";
import { MedicinesService } from "../services/medicines.service";
import { Router } from "@angular/router";
import { Medicine } from "../model/medicine";
import { UserMedicinesService } from "../services/usermedicine.service";

import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { ModalComponent } from "./modal/modal.component";
import { DeviceService } from "../services/device.service";

@Component({
    selector: 'app-medicines',
    templateUrl: './medicines.component.html',
    styleUrls: ['./medicines.component.css']
})
export class MedicinesComponent implements OnInit {
    
    constructor(
        private medicineService: MedicinesService,
        private userMedicineService: UserMedicinesService,
        private router: Router,
        private ngbModal: NgbModal,
        private deviceService: DeviceService
    ) {}

    p:number = 1;
    enteredSearchValue: string = '';
    medicines: Medicine[] = [];
    
    closeResult = '';
    text = ''
    showMessage = false;
    isError = false;

    isMobile = false;
    
    ngOnInit(): void {
       this.getMedicineList("");
        this.isMobile = this.deviceService.isWebView();
    }

    isDarkMode = false;
    toggleTheme(){
        this.isDarkMode = !this.isDarkMode;
    }

    getMedicineList(search: String){
        this.medicineService.medicinesList(search).subscribe(data => {
            this.medicines = data;
        })
    }

    onSearchTextChanged(){
        this.getMedicineList(this.enteredSearchValue);
    }

    async addItem(medicine: Medicine){
        const ref = this.ngbModal.open(ModalComponent, {
            size: 'lg',
            centered: true,
            backdrop: 'static',
            keyboard: false
        })
        ref.componentInstance.row = {...medicine};
        try {
            const res = await ref.result;
            if(res?.action == 'save'){
                const hasDay = !(!res.item.days.monday && !res.item.days.tuesday && !res.item.days.wednesday && !res.item.days.thursday && !res.item.days.friday && !res.item.days.saturday && !res.item.days.sunday)
                
                const from = new Date(res.item?.fromDate as any);
                const to   = new Date(res.item?.toDate as any);
                const invalidFrom = !res.item?.fromDate || res.item?.fromDate === 'undefined' || isNaN(from.getTime());
                const invalidTo   = !res.item?.toDate   || res.item?.toDate   === 'undefined' || isNaN(to.getTime());

                if(invalidFrom || invalidTo || !hasDay){
                    this.showAlert("Hiba: Minden mező kitöltése szükséges!", true)
                    return;
                }
                this.userMedicineService.addMedicineToUser(res.item).subscribe(userMedicine => {
                    console.log(userMedicine);
                    this.showAlert("A gyógyszer sikeresen felvéve.", false)
                });
            }
        } catch (error) {
            
        }
        
    }

    showAlert(text: string, error: boolean){
        this.text = text;
        this.showMessage = true;
        this.isError = error;
    }

    decideMedicineIcon(packaging: String){
        const text = packaging.toLowerCase();

        if (text.includes('injekciós')) {
            return 'assets/icons/injection.png';
        }

        if ((text.includes('üveg') || text.includes('tartály')) && !text.includes('injekciós')) {
            return 'assets/icons/glass.png';
        }

        return 'assets/icons/pill.png';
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