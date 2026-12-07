import { CurrencyPipe, JsonPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Book } from '../shared/book';
import { RatingDisplay } from '../rating-display/rating-display';

@Component({
  imports: [CurrencyPipe, RatingDisplay],
  selector: 'app-book-card',
  styleUrl: './book-card.scss',
  templateUrl: './book-card.html',
})
export class BookCard {
  // hier fließen Daten hinein
  // von der Elternkomponente
  // von oben nach unten
  readonly book = input.required<Book>();
}
