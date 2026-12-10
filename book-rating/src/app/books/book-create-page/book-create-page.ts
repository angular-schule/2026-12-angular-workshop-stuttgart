import { Component, signal } from '@angular/core';
import { Book } from '../shared/book';
import { form, FormField, FormRoot, max, maxLength, min, minLength, provideSignalFormsConfig, required } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [FormField, FormRoot, JsonPipe],
  selector: 'app-book-create-page',
  styleUrl: './book-create-page.scss',
  templateUrl: './book-create-page.html',
  providers: [
    provideSignalFormsConfig({
      classes: {
        // CSS-Klasse "invalid" anwenden, wenn Feld "invalid" und "touched" ist
        invalid: (formField) => formField.state().invalid() && formField.state().touched()
      }
    })
  ]
})
export class BookCreatePage {
  // Datenmodell
  protected readonly bookFormData = signal<Book>({
    isbn: '',
    title: '',
    description: '',
    rating: 1,
    price: 0,
    authors: [],
    firstThumbnailUrl: '',

  });

  // Formularmodell
  // FieldTree: Navigation durch den Formularbaum
  protected readonly bookForm = form(
    this.bookFormData,
    // Schema
    (path) => {
      required(path.isbn);
      minLength(path.isbn, 10);
      maxLength(path.isbn, 10);

      required(path.title);
      maxLength(path.title, 50);

      required(path.rating);
      min(path.rating, 1);
      max(path.rating, 5);

      required(path.price);
      min(path.price, 0);
    }
  );
}
