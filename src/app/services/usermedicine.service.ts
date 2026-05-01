import { Injectable } from "@angular/core";
import{ HttpClient, HttpHeaders} from '@angular/common/http'
import { catchError, Observable, throwError } from "rxjs";
import { UserMedicine } from "../model/userMedicine";
import { Schedule } from "../model/schedule";
import { enviroment } from "src/enviroments/enviroment";

@Injectable({
    providedIn: 'root'
})
export class UserMedicinesService {
    serviceUrl= enviroment.apiURL;
    headers = new HttpHeaders().set('Content-Type', 'application/json');

    constructor(
        private http: HttpClient
    ){}

    addMedicineToUser(schedule: Schedule): Observable<UserMedicine> {
        const url = `${this.serviceUrl}/api/usermedicine/`;
         return this.http.post<UserMedicine>(url, schedule).pipe(
            catchError(error => {
                return throwError(() => error);
            })
         );
    }

}