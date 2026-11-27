import { Component, inject } from '@angular/core';
import { CatalogSearchStore } from '../stores/catalog-search-store';
import { FormField } from '@angular/forms/signals';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-list',
  imports: [FormField, CurrencyPipe],
  template: `
    <input type="search" [formField]="store.filterForm.search" placeholder="Buscar..." />

    @if(store.catalog.isLoading() && store.products().length === 0) {
      <p>Cargando...</p>
    } @else if (store.catalog.error()) {
      <p>Ocurrió un error al consultar el catálogo.</p>
      <button type="button" (click)="store.retry()" >Reintentar</button>
    } @else {
      <div>
        @for(product of store.products(); track product.id) {
          <div>{{ product.title }} - {{ product.price | currency }}</div>
        } @empty {
          <p>Sin resultados</p>
        }
      </div>

      <button type="button" (click)="store.nextPage()" [disabled]="store.isRefreshing()">
        Siguiente ({{ store.products().length }} / {{ store.total() }})
      </button>
    }
  `,
})
export default class ProductList {
  protected readonly store = inject(CatalogSearchStore);
}
