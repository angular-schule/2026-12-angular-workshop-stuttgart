import { DatePipe } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter, interval, map, take } from 'rxjs';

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
    interval(1000).pipe(
      map(e => e * 3),
      // filter(e => e % 2 === 0),
      // take(5)
      takeUntilDestroyed()
    ).subscribe({
      next: e => console.log(e),
      complete: () => console.log('COMPLETE')
    });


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
