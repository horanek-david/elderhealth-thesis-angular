import { Injectable } from "@angular/core";
import{ HttpClient, HttpHeaders} from '@angular/common/http'
import { catchError, Observable, throwError } from "rxjs";
import { Schedule } from "../model/schedule";
import { enviroment } from "src/enviroments/enviroment";

@Injectable({
    providedIn: 'root'
})
export class UserMedicineUsedService {
    serviceUrl= enviroment.apiURL;
    headers = new HttpHeaders().set('Content-Type', 'application/json');

    constructor(
        private http: HttpClient
    ){}

    scheduleList(): Observable<Schedule[]> {
        const url = `${this.serviceUrl}/api/usermedicine/all`;
            return this.http.get<Schedule[]>(url).pipe(
            catchError(error => {
                return throwError(() => error);
            })
            );
    }

}