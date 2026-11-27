import { CurrencyPipe, DecimalPipe, TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { RatingComponent } from './rating-component';

@Component({
  selector: 'app-card-component',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CurrencyPipe,
    DecimalPipe,
    TitleCasePipe,
    RatingComponent,
    HlmCardImports,
    HlmButtonImports,
    HlmBadgeImports,
  ],
  template: `
    <section
      hlmCard
      class="flex h-full w-full flex-col pt-0 transition-shadow duration-200 hover:shadow-md"
    >
      <div class="relative aspect-4/3 w-full overflow-hidden rounded-t-xl bg-muted/60">
        <img
          [src]="image()[0] ?? ''"
          [alt]="title()"
          class="size-full object-contain p-4 transition-transform duration-300 group-hover/card:scale-105"
          loading="lazy"
        />
        @if (category(); as categoryName) {
          <span hlmBadge variant="secondary" class="absolute top-3 left-3 shadow-xs">
            {{ categoryName | titlecase }}
          </span>
        }
        @if (discountPercentage() > 0) {
          <span hlmBadge variant="destructive" class="absolute top-3 right-3 shadow-xs">
            -{{ discountPercentage() | number: '1.0-0' }}%
          </span>
        }
      </div>

      <div hlmCardHeader>
        <h3 hlmCardTitle class="line-clamp-1" [title]="title()">{{ title() }}</h3>
        @if (brand(); as brandName) {
          <p hlmCardDescription class="line-clamp-1">{{ brandName }}</p>
        }
        @if (price() !== undefined) {
          <div hlmCardAction>
            <span class="text-base font-semibold tabular-nums">{{ price() | currency }}</span>
          </div>
        }
      </div>

      <div hlmCardContent class="flex-1">
        <p class="line-clamp-2 text-sm text-muted-foreground">{{ description() }}</p>
      </div>

      <div hlmCardFooter class="justify-between gap-2">
        <app-rating-component [value]="rating()" />
        <button hlmBtn size="sm" type="button">Buy Now</button>
      </div>
    </section>
  `,
})
export class CardComponent {
  readonly image = input.required<string[]>();
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly rating = input.required<number>();
  readonly price = input<number>();
  readonly category = input<string>();
  readonly brand = input<string>();
  readonly discountPercentage = input<number>(0);
}
