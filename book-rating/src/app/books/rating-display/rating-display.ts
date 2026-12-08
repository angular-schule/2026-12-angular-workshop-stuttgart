import { Component, computed, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-rating-display',
  styleUrl: './rating-display.scss',
  templateUrl: './rating-display.html',
})
export class RatingDisplay {
  readonly rating = input.required<number>();
  protected readonly starsArray = computed(() => Array.from({ length: Math.max(this.rating(), 0) }))
}
