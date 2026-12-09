import { Component, inject } from '@angular/core';
import { Book } from '../shared/book';
import { BookCard } from '../book-card/book-card';
import { BookRatingHelper } from '../shared/book-rating-helper';
import { DateTimeDisplay } from '../date-time-display/date-time-display';
import { BookStore } from '../shared/book-store';

@Component({
  imports: [BookCard, DateTimeDisplay],
  selector: 'app-dashboard-page',
  styleUrl: './dashboard-page.scss',
  templateUrl: './dashboard-page.html',
})
export class DashboardPage {
  #bookRatingHelper = inject(BookRatingHelper);
  #bookStore = inject(BookStore);

  protected readonly books = this.#bookStore.getAllResource();

  doRateUp(book: Book) {
    const ratedBook = this.#bookRatingHelper.rateUp(book);
    this.#updateBookList(ratedBook);
  }
  
  doRateDown(book: Book) {
    const ratedBook = this.#bookRatingHelper.rateDown(book);
    this.#updateBookList(ratedBook);
  }

  #updateBookList(ratedBook: Book) {
    this.books.value.update(currentList => {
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