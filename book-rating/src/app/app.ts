import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Counter } from './counter/counter';

@Component({
  // alles was wir im Template (!) dieser Komponente nutzen wollen
  imports: [RouterOutlet, Counter, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly menuOpen = signal(false);
  protected readonly title = signal('book-rating');
}
