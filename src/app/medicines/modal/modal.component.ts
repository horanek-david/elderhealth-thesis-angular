import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal, NgbTimepickerModule } from '@ng-bootstrap/ng-bootstrap';
import { Medicine } from 'src/app/model/medicine';
import { FormsModule } from '@angular/forms';
import '@angular/localize/init';
import { Days, Schedule } from 'src/app/model/schedule';


@Component({
    selector: 'app-modal',
    templateUrl: './modal.component.html',
    styleUrls: ['./modal.component.css']
})
export class ModalComponent implements OnInit {
    
    constructor(
        public activeModal: NgbActiveModal,
    ) {}

    closeResult = '';
    isAtLimit = false;
    isAtFirst = true;
    @Input() row!: Medicine;

    fromDate!: Date;
    toDate!: Date;
    amount: number = 1;

    days: Days = {
        monday: false,
        tuesday: false,
        wednesday: false,
        thursday: false,
        friday: false,
        saturday: false,
        sunday: false
    };

    times: { hour: number; minute: number }[] = [
        { hour: 0, minute: 0 }
    ];
    
    ngOnInit(): void {
    }

    save(){
        const updated: Schedule = { 
            medicineId: this.row.id,
            fromDate: this.fromDate,
            toDate: this.toDate,
            amount: this.amount,
            days: this.days,
            times: this.times

        }
        this.activeModal.close({action: 'save', item: updated})
    }

    addTime() {
        const maxTimes = 6;
        if(this.times.length < maxTimes){
            this.times.push({ hour: 0, minute: 0 });
            if(this.times.length === maxTimes){
                this.isAtLimit = true;
            }
        }
        if(this.times.length > 0) {
            this.isAtFirst = false;
        }
    }

    removeTime() {
        if (this.times.length > 1) {
            this.times.pop();
        }

        if (this.times.length < 6) {
            this.isAtLimit = false;
        }

        if (this.times.length === 1) {
            this.isAtFirst = true;
        }
    }

}