import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { catchError, Observable, throwError } from "rxjs";
import { JwtHelperService } from "@auth0/angular-jwt";
import { Router } from "@angular/router";

@Injectable({
    providedIn: 'root'
})
export class InterceptorService implements HttpInterceptor {

    private jwtHelper = new JwtHelperService()

    constructor(
        private router: Router,
    ){}

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        const token = localStorage.getItem('token');

        //Exception for the "/login" route.
        if(req.url.includes('/login')){
            return next.handle(req);
        }

        if(!token){
            localStorage.clear();
            this.router.navigate(['/login']);

            return throwError(() => new Error('Token is not valid.'));
        }

        //Validation of the token.
        if(this.jwtHelper.isTokenExpired(token)){
            localStorage.clear();
            this.router.navigate(['/login']);

            return throwError(() => new Error('The token expired.'));
        }

        //Add token to the request.
        const clonedRequest = req.clone({
            setHeaders: {
                Authorization: `Bearer: ${token}`
            }
        });


        return next.handle(clonedRequest).pipe(
            catchError(error => {
                if(error.status === 401){
                    localStorage.clear();
                    this.router.navigate(['/login']);
                }
                return throwError(() => error);
            })
        );
    }

}