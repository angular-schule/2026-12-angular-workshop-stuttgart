import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-counter',
  styleUrl: './counter.scss',
  templateUrl: './counter.html',
})
export class Counter {
  protected readonly myCounter = signal(0);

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
