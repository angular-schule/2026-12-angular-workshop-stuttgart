import { CurrencyPipe, JsonPipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { Book } from '../shared/book';
import { RatingDisplay } from '../rating-display/rating-display';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CurrencyPipe, RatingDisplay, RouterLink],
  selector: 'app-book-card',
  styleUrl: './book-card.scss',
  templateUrl: './book-card.html',
})
export class BookCard {
  // hier fließen Daten hinein
  // von der Elternkomponente
  // von oben nach unten
  readonly book = input.required<Book>();

  // hier fließen Daten hinaus
  // zur Elternkomponente
  // von unten nach oben
  readonly rateUp = output<Book>();
  readonly rateDown = output<Book>();

  protected readonly authors = computed(() => this.book().authors.join(', '));

  protected readonly rateUpDisabled = computed(() => this.book().rating >= 5);
  protected readonly rateDownDisabled = computed(() => this.book().rating <= 1);

  doRateUp() {
    this.rateUp.emit(this.book());
  }

  doRateDown() {
    this.rateDown.emit(this.book());
  }
}
