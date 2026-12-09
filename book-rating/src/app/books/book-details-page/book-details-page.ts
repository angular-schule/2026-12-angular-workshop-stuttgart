import { httpResource } from '@angular/common/http';
import { Component, inject, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Book } from '../shared/book';
import { RatingDisplay } from '../rating-display/rating-display';
import { BookStore } from '../shared/book-store';

@Component({
  imports: [RouterLink, CurrencyPipe, RatingDisplay],
  selector: 'app-book-details-page',
  styleUrl: './book-details-page.scss',
  templateUrl: './book-details-page.html',
})
export class BookDetailsPage {
  #bookStore = inject(BookStore);
  readonly isbn = input.required<string>();

  protected readonly book = this.#bookStore.getSingleResource(() => this.isbn());
}