import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-rating-component',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="inline-flex items-center gap-0.5"
      role="img"
      [attr.aria-label]="'Rating: ' + roundedValue() + ' out of 5 stars'"
    >
      @for (star of stars; track star) {
        <span class="relative inline-block size-5">
          <svg
            class="size-5 text-muted-foreground/30"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          @if (roundedValue() >= star) {
            <svg
              class="absolute inset-0 size-5 text-amber-400"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          } @else if (roundedValue() === star - 0.5) {
            <span class="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
              <svg
                class="size-5 text-amber-400"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </span>
          }
        </span>
      }
    </div>
  `,
})
export class RatingComponent {
  readonly value = input<number>(0);

  protected readonly stars = [1, 2, 3, 4, 5];

  protected readonly roundedValue = computed(() => {
    const clamped = Math.min(5, Math.max(0, this.value() || 0));
    return Math.round(clamped * 2) / 2;
  });
}
