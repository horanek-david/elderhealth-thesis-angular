import { Component, OnInit } from "@angular/core";
import { MedicinesService } from "../services/medicines.service";
import { Router } from "@angular/router";
import { Medicine } from "../model/medicine";

@Component({
    selector: 'app-medicines',
    templateUrl: './medicines.component.html',
    styleUrls: ['./medicines.component.css']
})
export class MedicinesComponent implements OnInit {
    
    constructor(
        private medicineService: MedicinesService,
        private router: Router,
    ) {}

    p:number = 1;
    enteredSearchValue: string = '';
    medicines: Medicine[] = [];
    
    ngOnInit(): void {
       this.getMedicineList("");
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
        console.log(this.enteredSearchValue);
        this.getMedicineList(this.enteredSearchValue);
    }

}