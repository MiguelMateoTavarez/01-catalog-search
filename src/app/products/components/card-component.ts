import { Component, input, OnInit } from '@angular/core';
import { RatingComponent } from './rating-component';

@Component({
  selector: 'app-card-component',
  imports: [RatingComponent],
  template: `
    <div class="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img [src]="image()" alt="Shoes" />
      </figure>
      <div class="card-body">
        <h2 class="card-title">{{ title() }}</h2>
        <p>{{ description() }}</p>
        <div class="card-actions justify-between">
          <app-rating-component [value]="rating()" />
          <button class="btn btn-primary">Buy Now</button>
        </div>
      </div>
    </div>
  `,
})
export class CardComponent implements OnInit {
  image = input.required<string[]>();
  title = input.required<string>();
  description = input.required<string>();
  rating = input.required<number>();

  ngOnInit(): void {
    console.log(this.description());
  }
}
