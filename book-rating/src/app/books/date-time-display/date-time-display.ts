import { DatePipe } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';

@Component({
  imports: [DatePipe],
  selector: 'app-date-time-display',
  styleUrl: './date-time-display.scss',
  templateUrl: './date-time-display.html',
})
export class DateTimeDisplay {
  protected readonly currentDate = signal(Date.now());

  #destroyRef = inject(DestroyRef);

  constructor() {
    const myInterval = setInterval(() => {
      this.currentDate.set(Date.now());
      console.log(this.currentDate());
    }, 1000);

    // beim Beenden der Komponente: Intervall beenden
    this.#destroyRef.onDestroy(() => {
      console.log('DESTROY');
      clearInterval(myInterval);
    })
  }
}
