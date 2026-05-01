import { LOCALE_ID, NgModule } from '@angular/core';
import { NgbModule, NgbTimepicker } from '@ng-bootstrap/ng-bootstrap';
import { BrowserModule } from '@angular/platform-browser';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { LoginComponent } from './authentication/login.component';
import { RegisterComponent } from './registration/register.component';
import { HomeComponent } from './home/home.component';
import { ScheduleComponent } from './schedule/schedule.component';
import { CalendarComponent } from './calendar/calendar.component';

import { CalendarModule, DateAdapter, CalendarCommonModule, CalendarMonthModule, CalendarWeekModule, CalendarDayModule } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { MedicinesComponent } from './medicines/medicines.component';
import { InterceptorService } from './services/interceptor.service';

import { registerLocaleData } from '@angular/common';
import localeHu from '@angular/common/locales/hu';
import { ModalComponent } from './medicines/modal/modal.component';
import { SchModalComponent } from './schedule/modal/schmodal.component';
import { AlertComponent } from './alert/alert.component';
import { AccountComponent } from './account/account.component';
registerLocaleData(localeHu);

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    HomeComponent,
    ScheduleComponent,
    MedicinesComponent,
    CalendarComponent,
    ModalComponent,
    SchModalComponent,
    AlertComponent,
    AccountComponent
  ],
  imports: [
    NgbModule,
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    CalendarModule.forRoot({ provide: DateAdapter, useFactory: adapterFactory }),
    CalendarCommonModule,
    CalendarMonthModule,
    CalendarWeekModule,
    CalendarDayModule,
    NgxPaginationModule,
    FormsModule,
    NgbTimepicker
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: InterceptorService, multi: true },
    { provide: LOCALE_ID, useValue: 'hu' }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
