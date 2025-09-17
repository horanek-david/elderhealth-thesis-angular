import { Injectable } from "@angular/core";
import{ HttpClient, HttpHeaders} from '@angular/common/http'

@Injectable({
    providedIn: 'root'
})
export class AppService {
    serviceUrl= 'http://localhost:8080';
    headers = new HttpHeaders().set('Content-Type', 'application/json');

    constructor(
        private http: HttpClient,
    ){}

}