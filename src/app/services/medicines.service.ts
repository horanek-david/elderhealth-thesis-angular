import { Injectable } from "@angular/core";
import{ HttpClient, HttpHeaders} from '@angular/common/http'
import { Medicine } from "../model/medicine";
import { catchError, Observable, throwError } from "rxjs";
import { enviroment } from "src/enviroments/enviroment";

@Injectable({
    providedIn: 'root'
})
export class MedicinesService {
    serviceUrl= enviroment.apiURL;
    headers = new HttpHeaders().set('Content-Type', 'application/json');

    constructor(
        private http: HttpClient
    ){}

    medicinesList(name: String): Observable<Medicine[]> {
        const query = name !== null? `?name=${name}`: "";
        const url = `${this.serviceUrl}/api/medicine/${query}`;
         return this.http.get<Medicine[]>(url).pipe(
            catchError(error => {
                return throwError(() => error);
            })
         );
    }

}