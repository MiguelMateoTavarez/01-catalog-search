import { Component, inject } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { CardComponent } from '../components/card-component';
import { CatalogSearchStore } from '../stores/catalog-search-store';

@Component({
  selector: 'app-product-list',
  imports: [FormField, CardComponent, HlmButtonImports, HlmInputImports],
  template: `
    <section class="grid gap-4 p-4">
      <article class="flex w-full items-center justify-between gap-4 rounded-lg border border-border bg-card p-3 text-card-foreground shadow-sm">
        <h2 class="text-2xl font-semibold">Store</h2>
        <input
          hlmInput
          class="max-w-xs"
          type="search"
          [formField]="store.filterForm.search"
          placeholder="Buscar..."
        />
      </article>
      <article class="grid gap-4">
        @if (store.catalog.isLoading() && store.products().length === 0) {
          <p class="text-sm text-muted-foreground">Cargando...</p>
        } @else if (store.catalog.error()) {
          <div class="flex items-center gap-3">
            <p class="text-sm text-destructive">Ocurrió un error al consultar el catálogo.</p>
            <button hlmBtn variant="outline" type="button" (click)="store.retry()">Reintentar</button>
          </div>
        } @else {
          <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            @for (product of store.products(); track product.id) {
              <app-card-component
                [image]="product.images"
                [title]="product.title"
                [description]="product.description"
                [rating]="product.rating"
                [price]="product.price"
                [category]="product.category"
                [brand]="product.brand"
                [discountPercentage]="product.discountPercentage"
              />
            } @empty {
              <p class="text-sm text-muted-foreground">Sin resultados</p>
            }
          </div>

          <div>
            <button
              hlmBtn
              variant="secondary"
              type="button"
              (click)="store.nextPage()"
              [disabled]="store.isRefreshing()"
            >
              Siguiente ({{ store.products().length }} / {{ store.total() }})
            </button>
          </div>
        }
      </article>
    </section>
  `,
})
export default class ProductList {
  protected readonly store = inject(CatalogSearchStore);
}
