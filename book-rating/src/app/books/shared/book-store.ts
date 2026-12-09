import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service, Signal } from '@angular/core';
import { Book } from './book';
import { Observable } from 'rxjs';

@Service()
export class BookStore {
    #http = inject(HttpClient);
    #apiURL = 'https://api.angular.schule';

    getAll(): Observable<Book[]> {
        return this.#http.get<Book[]>(this.#apiURL + '/books');
    }

    getAllResource() {
        return httpResource<Book[]>(
            () => this.#apiURL + '/books',
            { defaultValue: [] }
        );
    }

    getSingleResource(isbn: () => string) {
        return httpResource<Book>(() => this.#apiURL + '/books/' + isbn());
    }

    create(book: Book): Observable<Book> {
        return this.#http.post<Book>(this.#apiURL + '/books', book);
    }
}
