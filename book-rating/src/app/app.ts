import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Counter } from './counter/counter';
import { DashboardPage } from './books/dashboard-page/dashboard-page';

@Component({
  // alles was wir im Template (!) dieser Komponente nutzen wollen
  imports: [RouterOutlet, Counter, DashboardPage],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('book-rating');
}
