import { Component, inject } from '@angular/core';
import { CatalogSearchStore } from '../stores/catalog-search-store';
import { FormField } from '@angular/forms/signals';
import { CardComponent } from '../components/card-component';

@Component({
  selector: 'app-product-list',
  imports: [FormField, CardComponent],
  template: `
    <section class="grid gap-4">
      <article class="w-full shadow-gray-600 shadow-md bg-base-400 flex justify-between items-center p-2">
        <h2 class="text-2xl font-semibold">Store</h2>
        <input
          class="input text-white"
          type="search"
          [formField]="store.filterForm.search"
          placeholder="Buscar..."
        />
      </article>
      <article>
        @if (store.catalog.isLoading() && store.products().length === 0) {
          <p>Cargando...</p>
        } @else if (store.catalog.error()) {
          <p>Ocurrió un error al consultar el catálogo.</p>
          <button type="button" (click)="store.retry()">Reintentar</button>
        } @else {
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
            @for (product of store.products(); track product.id) {
              <app-card-component
                [image]="product.images"
                [title]="product.title"
                [description]="product.description"
                [rating]="product.rating"
              />
            } @empty {
              <p>Sin resultados</p>
            }
          </div>

          <button type="button" (click)="store.nextPage()" [disabled]="store.isRefreshing()">
            Siguiente ({{ store.products().length }} / {{ store.total() }})
          </button>
        }
      </article>
    </section>
  `,
})
export default class ProductList {
  protected readonly store = inject(CatalogSearchStore);
}
