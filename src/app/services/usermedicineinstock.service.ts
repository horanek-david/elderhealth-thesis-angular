import { Injectable } from "@angular/core";
import{ HttpClient, HttpHeaders } from '@angular/common/http'
import { catchError, Observable, throwError } from "rxjs";
import { MedicineAmount } from "../model/medicineAmount";
import { MedicineTotalAmount, UserMedicineInStock } from "../model/medicineTotalAmount";
import { enviroment } from "src/enviroments/enviroment";
import { UserInstock } from "../model/userInstock";

@Injectable({
    providedIn: 'root'
})
export class UserMedicineInStockService {
    serviceUrl= enviroment.apiURL;
    headers = new HttpHeaders().set('Content-Type', 'application/json');

    constructor(
        private http: HttpClient
    ){}

    addAmountToMedicine(medicineAmount: MedicineAmount, umId: number): Observable<any> {
        const url = `${this.serviceUrl}/api/usermedicineinstock/?umId=${umId}&amount=${medicineAmount.amount}&expiringDate=${medicineAmount.expireDate}&process=0`;
         return this.http.post<any>(url, {}).pipe(
            catchError(error => {
                return throwError(() => error);
            })
         );
    }

    takeMedicine(amount: number, batchId: number, umId: number): Observable<any> {
        const url = `${this.serviceUrl}/api/usermedicineinstock/?umId=${umId}&amount=${amount}&batchId=${batchId}&process=1`;
         return this.http.post<any>(url, {}).pipe(
            catchError(error => {
                return throwError(() => error);
            })
         );
    }

    getTotalAmountOfMedicines(){
        const url = `${this.serviceUrl}/api/usermedicineinstock/total`;
            return this.http.get<MedicineTotalAmount[]>(url).pipe(
            catchError(error => {
                return throwError(() => error);
            })
        );
    }

     getTodaysMedicineIntake(){
        const url = `${this.serviceUrl}/api/usermedicineinstock/dailytaken`;
            return this.http.get<UserMedicineInStock[]>(url).pipe(
            catchError(error => {
                return throwError(() => error);
            })
        );
    }

    removeUserMedicine(umId: number): Observable<any> {
        const url = `${this.serviceUrl}/api/usermedicine/${umId}`;
         return this.http.delete<any>(url, {}).pipe(
            catchError(error => {
                return throwError(() => error);
            })
         );
    }

    getInstockOfUser(){
        const url = `${this.serviceUrl}/api/usermedicineinstock/`;
            return this.http.get<UserInstock[]>(url).pipe(
            catchError(error => {
                return throwError(() => error);
            })
        );
    }

}