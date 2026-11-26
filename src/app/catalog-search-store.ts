import { computed, debounced, inject, Injectable, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { form } from '@angular/forms/signals';
import { Product } from './interfaces/product.interface';
import { ProductService } from './product-service';

@Injectable()
export class CatalogSearchStore {
  private productsService = inject(ProductService);
  
  searchModel = signal({
    search: ''
  });
  searchForm = form(this.searchModel);

  private searchQuery = computed<string>(() => this.searchModel().search.trim());
  private searchDebounced = debounced(this.searchQuery, 300);

  readonly skip = linkedSignal(() => {
    this.searchDebounced.value();
    return 0;
  });
  readonly limit = signal(10);

  private productResource = rxResource({
    params: () => {
      const q = this.searchDebounced.value();
      if (q === undefined) return undefined;
      return {q, limit: this.limit(), skip: this.skip()};
    },
    stream: ({ params }) => this.productsService.getAllProducts(params),
  });

  readonly products = linkedSignal<Product[] | undefined, Product[]>({
    source: () => this.productResource.value()?.products,
    computation: (nextProducts, previous) => {
      if (nextProducts !== undefined) return nextProducts;
      return previous?.value ?? [];
    }
  });

  readonly total = computed(() => this.productResource.value()?.total ?? 0);
  readonly isInitialLoading = computed(
    () => this.productResource.isLoading() && this.products().length === 0 && !this.productResource.error()
  );
  readonly isRefreshing = computed(
    () => this.productResource.isLoading() && this.products().length > 0
  );
  readonly error = this.productResource.error;

  retry(): void {
    this.productResource.reload();
  }

  nextPage(): void {
    if (this.skip() + this.limit() < this.total()) {
      this.skip.update((current) => current + this.limit());
    }
  }
}
