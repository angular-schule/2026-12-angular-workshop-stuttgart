import { httpResource } from '@angular/common/http';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Book } from '../shared/book';

@Component({
  imports: [RouterLink],
  selector: 'app-book-details-page',
  styleUrl: './book-details-page.scss',
  templateUrl: './book-details-page.html',
})
export class BookDetailsPage {
  readonly isbn = input.required<string>();

  protected readonly book = httpResource<Book>(() => 'https://api.angular.schule/books/' + this.isbn())
}