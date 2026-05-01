import { Injectable } from "@angular/core";
import{ HttpClient, HttpHeaders} from '@angular/common/http'
import { User } from "../model/user";
import { AuthResponse } from "../model/authresponse";
import { catchError, map, throwError } from "rxjs";
import { enviroment } from "src/enviroments/enviroment";

@Injectable({
    providedIn: 'root'
})
export class RegisterService {
    serviceUrl= enviroment.apiURL;
    headers = new HttpHeaders().set('Content-Type', 'application/json');

    constructor(
        private http: HttpClient
    ){}

    registerUser(data: User) {
        const url = `${this.serviceUrl}/api/user/`;
        return this.http.post<AuthResponse>(url, data).pipe(
            map(response => {
                console.log(response);
                return response;
            }), 
            catchError(error => {
                return throwError(() => error);
            })
        );
    }

}