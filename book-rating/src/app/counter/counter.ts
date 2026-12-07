import { Component, computed, effect, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-counter',
  styleUrl: './counter.scss',
  templateUrl: './counter.html',
})
export class Counter {
  protected readonly myCounter = signal(0);
  protected readonly myCounter1000 = computed(() => this.myCounter() * 1000);

  constructor() {

    // Effect: führt die Funktion aus, wenn ein darin verwendetes Signal seinen Wert ändert
    effect(() => {
      console.log('COUNTER:', this.myCounter());
    });
  }

  increment() {
    this.myCounter.update(c => c + 1);
  }
  
  decrement() {
    this.myCounter.update(c => c - 1);
  }

  reset() {
    this.myCounter.set(0);
  }
}
