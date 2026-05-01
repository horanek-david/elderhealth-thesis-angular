import { Injectable } from "@angular/core";
import{ HttpClient, HttpHeaders} from '@angular/common/http'
import { loginUser } from "../model/loginUser";
import { AuthResponse } from "../model/authresponse";
import { catchError, map, throwError } from "rxjs";
import { enviroment } from "src/enviroments/enviroment";

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    serviceUrl= enviroment.apiURL;
    headers = new HttpHeaders().set('Content-Type', 'application/json');

    constructor(
        private http: HttpClient
    ){}

    loginUser(data: loginUser) {
        const url = `${this.serviceUrl}/api/user/login`;
        return this.http.post<AuthResponse>(url, data).pipe(
            map(response => {
                (window as any).Android?.setBearer(response.token);
                (window as any).Android?.reschedule();
                localStorage.setItem('token', response.token);
                console.log(response);
                return response;
            }), 
            catchError(error => {
                return throwError(() => error);
            })
        );
    }

    logoutUser(){
        localStorage.clear();
    }

}