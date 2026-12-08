import { Component, computed, effect, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-counter',
  styleUrl: './counter.scss',
  templateUrl: './counter.html',
})
export class Counter {
  protected readonly myCounter = signal({ counter: 0, name: 'F', city: 'S', year: 2026 });
  protected readonly myCounter1000 = computed(() => this.myCounter().counter * 1000);

  constructor() {
    // Effect: führt die Funktion aus, wenn ein darin verwendetes Signal seinen Wert ändert
    effect(() => {
      console.log('COUNTER:', this.myCounter());
    });
  }

  increment() {
    this.myCounter.update(c => {
      return {
        ...c,
        counter: c.counter + 1
      };
    });
  }
  
  decrement() {
    this.myCounter.update(c => {
      return { ...c, counter: c.counter - 1 }
    });
  }

  reset() {
    this.myCounter.update(c => {
      return { ...c, counter: 0 }
    })
  }
}
