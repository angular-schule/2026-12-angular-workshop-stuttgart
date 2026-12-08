import { DatePipe } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  imports: [DatePipe],
  selector: 'app-date-time-display',
  styleUrl: './date-time-display.scss',
  templateUrl: './date-time-display.html',
})
export class DateTimeDisplay {
  protected readonly currentDate = signal(Date.now());

  constructor() {
    setInterval(() => {
      this.currentDate.set(Date.now())
    }, 1000);
  }
}
