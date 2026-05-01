import { Injectable } from "@angular/core";
import{ HttpClient, HttpHeaders} from '@angular/common/http'
import { enviroment } from "src/enviroments/enviroment";

@Injectable({
    providedIn: 'root'
})
export class AppService {
    serviceUrl= enviroment.apiURL;
    headers = new HttpHeaders().set('Content-Type', 'application/json');

    constructor(
        private http: HttpClient,
    ){}

}