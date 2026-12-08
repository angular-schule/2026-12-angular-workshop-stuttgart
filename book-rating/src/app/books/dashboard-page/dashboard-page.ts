import { Component, signal } from '@angular/core';
import { Book } from '../shared/book';
import { BookCard } from '../book-card/book-card';
import { BrowserModule } from '@angular/platform-browser';

@Component({
  imports: [BookCard],
  selector: 'app-dashboard-page',
  styleUrl: './dashboard-page.scss',
  templateUrl: './dashboard-page.html',
})
export class DashboardPage {
  protected readonly books = signal<Book[]>([]);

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
    const ratedBook = {
      ...book,
      rating: book.rating + 1
    };

    this.#updateBookList(ratedBook);
  }
  
  doRateDown(book: Book) {
    const ratedBook = {
      ...book,
      rating: book.rating - 1
    };
    
    this.#updateBookList(ratedBook);

    // [1,2,3,4,5,6].filter(e => e > 3) // [4, 5, 6]
    // [1,2,3,4,5,6].map(e => e * 10) // [10, 20, 30, 40, 50, 60]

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