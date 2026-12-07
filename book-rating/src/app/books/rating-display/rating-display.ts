import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-rating-display',
  styleUrl: './rating-display.scss',
  templateUrl: './rating-display.html',
})
export class RatingDisplay {
  readonly rating = input.required<number>();
}
