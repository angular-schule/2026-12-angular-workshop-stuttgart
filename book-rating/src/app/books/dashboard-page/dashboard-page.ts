import { Component, inject, signal } from '@angular/core';
import { Book } from '../shared/book';
import { BookCard } from '../book-card/book-card';
import { BookRatingHelper } from '../shared/book-rating-helper';
import { DateTimeDisplay } from '../date-time-display/date-time-display';

@Component({
  imports: [BookCard, DateTimeDisplay],
  selector: 'app-dashboard-page',
  styleUrl: './dashboard-page.scss',
  templateUrl: './dashboard-page.html',
})
export class DashboardPage {
  protected readonly books = signal<Book[]>([]);

  #bookRatingHelper = inject(BookRatingHelper);

  constructor() {
    this.books.set([
      {
        isbn: '9780132350884',
        title: 'Clean Code',
        authors: ['Robert C. Martin'],
        price: 39.95,
        description: 'Ein Klassiker über das Schreiben von lesbarem und wartbarem Code.',
        rating: 5,
      },
      {
        isbn: '9780135957059',
        title: 'The Pragmatic Programmer',
        authors: ['David Thomas', 'Andrew Hunt'],
        price: 44.95,
        description: 'Praktische Tipps und Denkweisen für professionelle Softwareentwickler.',
        rating: 5,
      },
      {
        isbn: '9780201633610',
        title: 'Design Patterns',
        authors: ['Erich Gamma', 'Richard Helm', 'Ralph Johnson', 'John Vlissides'],
        price: 54.99,
        description: 'Die Gang-of-Four-Sammlung wiederverwendbarer objektorientierter Entwurfsmuster.',
        rating: 4,
      },
      {
        isbn: '9780134757599',
        title: 'Refactoring',
        authors: ['Martin Fowler'],
        price: 49.99,
        description: 'Wie man bestehenden Code schrittweise verbessert, ohne sein Verhalten zu ändern.',
        rating: 4,
      },
      {
        isbn: '9781593279509',
        title: 'Eloquent JavaScript',
        authors: ['Marijn Haverbeke'],
        price: 29.95,
        description: 'Eine umfassende Einführung in JavaScript und die Programmierung allgemein.',
        rating: 4,
      },
    ]);
  }

  doRateUp(book: Book) {
    const ratedBook = this.#bookRatingHelper.rateUp(book);
    this.#updateBookList(ratedBook);
  }
  
  doRateDown(book: Book) {
    const ratedBook = this.#bookRatingHelper.rateDown(book);
    this.#updateBookList(ratedBook);
  }

  #updateBookList(ratedBook: Book) {
    this.books.update(currentList => {
      return currentList.map(b => {
        if (b.isbn === ratedBook.isbn) {
          return ratedBook;
        } else {
          return b;
        }
      });
    });
  }
}


/* TODO
- Datenmodell
- Daten
- Signal für Bücher
- anzeigen
*/