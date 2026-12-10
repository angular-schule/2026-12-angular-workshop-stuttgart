import { Component, inject, signal } from '@angular/core';
import { Book } from '../shared/book';
import { apply, applyEach, form, FormField, FormRoot, max, maxLength, min, minLength, pattern, provideSignalFormsConfig, required, schema, validate } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';
import { BookStore } from '../shared/book-store';
import { firstValueFrom } from 'rxjs';
import { Router } from '@angular/router';

const isbnSchema = schema<string>(path => {
  required(path, { message: 'Die ISBN muss angegeben werden.' });
  minLength(path, 10, { message: 'Die ISBN muss mindestens 10 Zeichen lang sein.' });
  maxLength(path, 10, { message: 'Die ISBN darf höchstens 10 Zeichen lang sein.' });
  pattern(path, /^\d*$/, { message: 'Die ISBN muss aus Zahlen bestehen.' })

  // Eigener Validator
  validate(path, (ctx) => {
    if (ctx.value().startsWith('978')) {
      // wenn gültig: null/undefined
      return null;
    } else {
      // wenn ungültig: dann Fehler
      return { kind: 'isbnprefix', message: 'ISBN muss mit 978 beginnen.' }
    }
  });
})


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
  #bookStore = inject(BookStore);
  #router = inject(Router);

  // Datenmodell
  protected readonly bookFormData = signal<Book>({
    isbn: '',
    title: '',
    description: '',
    rating: 1,
    price: 0,
    authors: ['', ''],
    firstThumbnailUrl: '',

  });

  // Formularmodell
  // FieldTree: Navigation durch den Formularbaum
  protected readonly bookForm = form(
    this.bookFormData,
    // Schema
    (path) => {
      apply(path.isbn, isbnSchema);

      required(path.title, { message: 'Der Titel muss angegeben werden.' });
      maxLength(path.title, 50, { message: 'Der Titel darf höchstens 50 Zeichen lang sein.' });

      required(path.rating, { message: 'Die Bewertung muss angegeben werden.' });
      min(path.rating, 1, { message: 'Die Bewertung muss mindestens 1 sein.' });
      max(path.rating, 5, { message: 'Die Bewertung darf höchstens 5 sein.' });

      required(path.price, { message: 'Der Preis muss angegeben werden.' });
      min(path.price, 0, { message: 'Der Preis darf nicht negativ sein.' });

      // mindestens 1 Autor muss vorhanden sein
      minLength(path.authors, 1);

      // applyEach: wendet das Schema auf jedes Feld eines Arrays an
      applyEach(path.authors, authorPath => {
        required(authorPath, { message: 'Autor muss angegeben werden.' })
      });
    },
    {
      submission: {
        // wird beim Absenden des Formulars ausgeführt
        // solange die Aktion läuft, ist Formular im Zustand "submitting"
        action: async (f) => {
          const newBook = f().value();

          try {
            const createdBook = await firstValueFrom(this.#bookStore.create(newBook));
          
            await this.#router.navigate(['/books', 'details', createdBook.isbn]);
            // await this.#router.navigateByUrl('/books/details/' + createdBook.isbn);
          } catch (e: unknown) {
            console.log(e); // TODO
          }
        }
      }
    }
  );

  addAuthorField() {
    this.bookForm.authors().value.update(currentAuthors => [...currentAuthors, '']);
  }
  
  removeLastAuthorField() {
    this.bookForm.authors().value.update(currentAuthors => currentAuthors.slice(0, -1));
  }
}


/*
TODO Absenden:
- auf Abschicken reagieren
- Browservalidierung deaktivieren
- Neuladen verhindern
- ungültige Eingaben blockieren! Alle Felder als touched markieren

- HTTP zum Server (HttpClient BookStore.create())
*/