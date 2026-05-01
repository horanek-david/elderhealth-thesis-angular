import { Component, Input, OnInit } from '@angular/core';
import { CalendarEvent, CalendarView } from 'angular-calendar';
import { UserMedicineUsedService } from '../services/usermedicineused.service';
import { Days } from '../model/schedule';
import { DeviceService } from '../services/device.service';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.component.html',
    styleUrls: ['./calendar.component.css']
})
export class CalendarComponent implements OnInit{
  readonly CalendarView = CalendarView;
  view: CalendarView = CalendarView.Month;
  viewDate = new Date();

  events: CalendarEvent[] = [];

  @Input() showToolbar = true;

  isMobile = false;

  constructor(
    private userMedicineUsed: UserMedicineUsedService,
    private deviceService: DeviceService
  ) {}
  
  ngOnInit(): void {
      this.schedule();
      this.isMobile = this.deviceService.isWebView();
  }

  schedule(){
    this.userMedicineUsed.scheduleList().subscribe(schedules => {
      const newEvents = [];
      for(const schedule of schedules){

        const sd = new Date(schedule.fromDate);
        const ed = new Date(schedule.toDate);
        const start = new Date(Date.UTC(sd.getFullYear(), sd.getMonth(), sd.getDate()));
        const end = new Date(Date.UTC(ed.getFullYear(), ed.getMonth(), ed.getDate()));
        
        for(let date = start.getTime(); date <= end.getTime(); date += 24 * 60 * 60 * 1000){
          const day = new Date(date);
          
          if(this.isDayEnabled(schedule.days, day.getDay())){

            for(let time of schedule.times){
              const eventTime = new Date(date);
              eventTime.setHours(time.hour, time.minute, 0, 0);
              
              newEvents.push(
              {
                title: schedule.medicineName || 'Gyógyszer',
                start: eventTime,
                end: eventTime,
                color: { primary: schedule.colour || '#000000', secondary: '#054e97ff' },
              });
            }   
          }
        }  
      }
      this.events = [...newEvents]
    });
  }

  isDayEnabled(days: Days, index: number){
    let result = false;
    switch(index){
      case 0: 
        result = days.sunday;
        break;
      case 1:
        result = days.monday;
        break;
      case 2:
        result = days.tuesday;
        break;
      case 3:
        result = days.wednesday;
        break;
      case 4:
        result = days.thursday;
        break;
      case 5:
        result = days.friday;
        break;
      case 6:
        result = days.saturday;
        break;
    }
    return result;
  }

  setView(view: CalendarView) { 
    this.view = view; 
  }

  closeOpenMonthViewDay() {

  }
  
}
