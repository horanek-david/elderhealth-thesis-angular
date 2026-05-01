import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { UserMedicineUsedService } from "../services/usermedicineused.service";
import { Schedule } from "../model/schedule";
import { SchModalComponent } from "./modal/schmodal.component";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { UserMedicineInStockService } from "../services/usermedicineinstock.service";
import { MedicineTotalAmount } from "../model/medicineTotalAmount";
import { DeviceService } from "../services/device.service";

@Component({
    selector: 'app-schedule',
    templateUrl: './schedule.component.html',
    styleUrls: ['./schedule.component.css']
})
export class ScheduleComponent implements OnInit {
    
    medicines: Schedule[] = [];
    amounts: MedicineTotalAmount[] = [];
    
    text = ''
    showMessage = false;
    isError = false;
    
    isMobile = false;

    constructor(
        private router: Router,
        private userMedicineUsed: UserMedicineUsedService,
        private userMedicineInStock: UserMedicineInStockService,
        private ngbModal: NgbModal,
        private deviceService: DeviceService
    ) {}
    
    ngOnInit(): void {
       this.schedule();
       this.totalAmount();
        this.isMobile = this.deviceService.isWebView();
    }

    schedule(){
        this.userMedicineUsed.scheduleList().subscribe(schedules => {
            this.medicines = schedules;
        });
    }

    totalAmount(){
        this.userMedicineInStock.getTotalAmountOfMedicines().subscribe(amounts => {
            this.amounts = amounts;
        })
    }

    availableMedicineAmount(schedule: Schedule){
        const items = this.amounts.filter(amount => amount.umId === schedule.id!);
        let usable = 0;
        let consumed = 0;
        let added = 0;
        for(const item of items){
           usable += item.usableStock;
           consumed += item.consumed;
           added += item.added;
        }

        return {
            usable,
            consumed
        }
    }

    async addItem(medicine: Schedule){
        const ref = this.ngbModal.open(SchModalComponent, {
                    size: 'lg',
                    centered: true,
                    backdrop: 'static',
                    keyboard: false
                })
                ref.componentInstance.row = {...medicine};
        try {
            const res = await ref.result;
            if(res?.action == 'save'){
                const expire   = new Date(res.item?.expireDate as any);
                const invalidFrom = !res.item?.expireDate || res.item?.expireDate === 'undefined' || isNaN(expire.getTime());
                if(invalidFrom){
                    this.showAlert('Hiba: Adjon meg lejárati dátumot a gyógyszerhez!', true);
                    return;
                }
                this.userMedicineInStock.addAmountToMedicine(res.item, medicine.id!).subscribe({
                    next: (data) => {
                        this.showAlert('Sikeresen felvitte a mennyiséget.', false);
                        this.schedule();
                        this.totalAmount();
                    },
                    error: (err) => {
                        this.showAlert('Hiba: Nincs ilyen gyógyszer!', true);
                    }
                });
            }
        } catch (error) {
            
        }
    }

    removeItem(medicine: Schedule){
        this.userMedicineInStock.removeUserMedicine(medicine.id!).subscribe(
            {
                next: (data) => {
                    this.showAlert('Sikeresen törölte a gyógyszerei közül.', false);
                    this.schedule();
                    this.totalAmount();
                },
                error: (err) => {
                    this.showAlert('Hiba: Nincs ilyen gyógyszer!', true);
                }
            });
    }

    showAlert(text: string, error: boolean){
        this.text = text;
        this.showMessage = true;
        this.isError = error;
    }


    isDarkMode = false;
    toggleTheme(){
        this.isDarkMode = !this.isDarkMode;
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