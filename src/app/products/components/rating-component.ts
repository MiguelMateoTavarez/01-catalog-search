import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-rating-component',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="rating rating-lg rating-half"
      role="img"
      [attr.aria-label]="'Rating: ' + roundedValue() + ' out of 5 stars'"
    >
      @for (step of halfSteps; track step; let isOdd = $odd) {
        <div
          class="mask mask-star-2 bg-amber-400"
          [class.mask-half-1]="!isOdd"
          [class.mask-half-2]="isOdd"
          [attr.aria-label]="step + ' star'"
          [attr.aria-current]="step === roundedValue() ? 'true' : null"
        ></div>
      }
    </div>
  `,
})
export class RatingComponent {
  readonly value = input<number>(0);

  protected readonly halfSteps = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];

  protected readonly roundedValue = computed(() => {
    const clamped = Math.min(5, Math.max(0, this.value() || 0));
    return Math.round(clamped * 2) / 2;
  });
}
