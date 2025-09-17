import { Injectable } from "@angular/core";
import{ HttpClient, HttpHeaders} from '@angular/common/http'
import { User } from "../model/user";
import { AuthResponse } from "../model/authresponse";
import { catchError, map, throwError } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    serviceUrl= 'http://localhost:8080';
    headers = new HttpHeaders().set('Content-Type', 'application/json');

    constructor(
        private http: HttpClient
    ){}

    loginUser(data: User) {
        const url = `${this.serviceUrl}/api/user/login`;
        return this.http.post<AuthResponse>(url, data).pipe(
            map(response => {
                localStorage.setItem('token', response.token);
                console.log(response);
                return response;
            }), 
            catchError(error => {
                return throwError(() => error);
            })
        );
    }

}