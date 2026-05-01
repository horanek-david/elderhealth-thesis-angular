import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import '@angular/localize/init';
import { MedicineAmount } from 'src/app/model/medicineAmount';


@Component({
    selector: 'app-schmodal',
    templateUrl: './schmodal.component.html',
    styleUrls: ['./schmodal.component.css']
})
export class SchModalComponent implements OnInit {
    
    constructor(
        public activeModal: NgbActiveModal,
    ) {}

    expireDate!: Date;
    amount: number = 1;
    
    ngOnInit(): void {
    }

    save(){
        const updated: MedicineAmount = {
            amount: this.amount,
            expireDate: this.expireDate
        }
        this.activeModal.close({action: 'save', item: updated})
    }

    

}