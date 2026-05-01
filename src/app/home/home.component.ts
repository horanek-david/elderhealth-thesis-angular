import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { UserMedicineUsedService } from "../services/usermedicineused.service";
import { formatDate } from '@angular/common';
import { Days, Schedule } from "../model/schedule";
import { MedicineTotalAmount, UserMedicineInStock } from "../model/medicineTotalAmount";
import { UserMedicineInStockService } from "../services/usermedicineinstock.service";
import { DeviceService } from "../services/device.service";

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
    
    constructor(
        private router: Router,
        private userMedicineUsed: UserMedicineUsedService,
        private userMedicineInStock: UserMedicineInStockService,
        private deviceService: DeviceService
    ) {}

    activeSchedules: any[] = [];
    todaysMedicineIntake: any[] = [];
    amounts: MedicineTotalAmount[] = [];
    dailyIntakes: UserMedicineInStock[] = [];

    text = ''
    showMessage = false;
    isError = false;

    isMobile = false;
    
    ngOnInit(): void {
        this.dailyIntake();
        this.totalAmount();
        this.todaysMedicines();
        this.isMobile = this.deviceService.isWebView();
    }

    private toLocalDate(date: string | Date): Date {
        if (date instanceof Date) return new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const [year, month, day] = String(date).split('-').map(Number);
        return new Date(year, (month ?? 1) - 1, day ?? 1);
    }

    dailyIntake(){
        this.userMedicineInStock.getTodaysMedicineIntake().subscribe(intakes => {
            this.dailyIntakes = intakes;
        })
    }

    todaysMedicines(){
        this.userMedicineUsed.scheduleList().subscribe(schedules => {

            //First part is for the side calendar/schedule. Check if any of the scheduled medicine take is on the current day.
            const today = this.toLocalDate(formatDate(new Date(), 'yyyy-MM-dd', 'hu-HU'));
            const hour: number = new Date().getHours();

            // Kiürítjük a tömnöket
            this.activeSchedules = [];
            this.todaysMedicineIntake = [];

            for(const schedule of schedules){
                let from = this.toLocalDate(schedule.fromDate);
                let to = this.toLocalDate(schedule.toDate);
                let availableAmount = this.availableMedicineAmount(schedule);
                if(today.getTime() >= from.getTime() && today.getTime() <= to.getTime()){
                    if(this.isDayEnabled(schedule.days, today.getDay())){
                        //If the scheduled medicine is on the current day, write out it's name and all the times it has to be taken.
                        const times = schedule.times.map(time => time.hour).sort((a, b) => a - b).map(time => time + ":00").join(" | ");
                        this.activeSchedules.push({
                            times,
                            name: schedule.medicineName,
                            colour: schedule.colour
                        });


                        //For the right side, get all the available medicines.
                        let batchId = 0;
                        const items = this.amounts.filter(amount => amount.umId === schedule.id!);
                        if(items && items.length > 0)
                            //When we have available, take one out of the first medicine.
                            batchId = items[0].batchId;

                        // Filter the daily intakes to count how many times the medicine was taken today. We need this to determine if the medicine is late or was taken.
                        let count = this.dailyIntakes.filter((data) => data.umId === schedule.id).length

                        for(const time of schedule.times) {
                            this.todaysMedicineIntake.push({
                                id: schedule.id,
                                medicineName: schedule.medicineName,
                                medicineId: schedule.medicineId,
                                amount: schedule.amount,
                                colour: schedule.colour,
                                time: time,
                                batchId: batchId,
                                availableAmount: availableAmount,
                                isLate: time.hour <= hour || count > 0, // the time is late or the medicine was already taken.
                                isBevette: count > 0 // Taken
                            })
                            if(count > 0) count--;
                        }
                    }
                }
            }
        })
    }

    totalAmount(){
        this.userMedicineInStock.getTotalAmountOfMedicines().subscribe(amounts => {
            this.amounts = amounts;
        })
    }

    isDayEnabled(days: Days, index: number){
        let result = false;
        switch(index){
          case 0: 
            result = days.sunday;
            break;
          case 1:
            result = days.monday;
            break;
          case 2:
            result = days.tuesday;
            break;
          case 3:
            result = days.wednesday;
            break;
          case 4:
            result = days.thursday;
            break;
          case 5:
            result = days.friday;
            break;
          case 6:
            result = days.saturday;
            break;
        }
        return result;
    }

    takeMedicine(amount: number, umId: number, batchId: number, availableAmount: number){
        if(availableAmount < 1){
            this.text = 'Hiba: Nincs gyógyszer a készleten. Kérem töltse fel!';
            this.showMessage = true;
            this.isError = true;
            return
        }
        this.userMedicineInStock.takeMedicine(amount, batchId, umId).subscribe(data => {
            this.dailyIntake();
            this.totalAmount();
            this.todaysMedicines();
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

        return usable;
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