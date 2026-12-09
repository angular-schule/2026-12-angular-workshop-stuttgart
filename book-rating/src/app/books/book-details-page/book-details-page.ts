import { httpResource } from '@angular/common/http';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Book } from '../shared/book';
import { BookStore } from '../shared/book-store';

@Component({
  imports: [RouterLink],
  selector: 'app-book-details-page',
  styleUrl: './book-details-page.scss',
  templateUrl: './book-details-page.html',
})
export class BookDetailsPage {
  #bookStore = inject(BookStore);
  readonly isbn = input.required<string>();

  protected readonly book = this.#bookStore.getSingleResource(() => this.isbn());
}