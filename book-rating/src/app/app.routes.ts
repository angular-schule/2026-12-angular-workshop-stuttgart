import { Routes } from '@angular/router';
import { booksRoutes } from './books/books.routes';
import { NotFoundPage } from './not-found-page/not-found-page';

export const routes: Routes = [
    // bei Weiterleitung vom leeren Pfad (fast) immer pathMatch:full
    { path: '', redirectTo: 'books/dashboard', pathMatch: 'full' },
    ...booksRoutes,
    
    // Wildcard-Route: immer ganz unten!
    { path: '**', component: NotFoundPage, title: 'Fehler' }
];
