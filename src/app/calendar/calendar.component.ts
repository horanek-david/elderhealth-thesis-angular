import { Component, Input } from '@angular/core';
import { CalendarEvent, CalendarView } from 'angular-calendar';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.component.html',
    styleUrls: ['./calendar.component.css']
})
export class CalendarComponent {
  readonly CalendarView = CalendarView;
  view: CalendarView = CalendarView.Month;   // <-- ez hiányzott
  viewDate = new Date();

  events: CalendarEvent[] = [
    { start: new Date(), title: 'An event' },
  ];

  @Input() showToolbar = true;

  setView(view: CalendarView) { this.view = view; }
  closeOpenMonthViewDay() { /* ha kell, ide jöhet logika */ }
}
