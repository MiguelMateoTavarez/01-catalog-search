import { computed, inject, linkedSignal, Service, signal } from '@angular/core';
import { ProductService } from '../services/product-service';
import { debounce, form } from '@angular/forms/signals';
import { rxResource } from '@angular/core/rxjs-interop';
import { withPreviousValue } from '../../shared/helpers/with-previous-value';

@Service()
export class CatalogSearchStore {
  private readonly productService = inject(ProductService);

  private readonly filterModel = signal({ search: ' '});
  readonly filterForm = form(this.filterModel, (path) => {
    debounce(path.search, 300);
  });

  readonly limit = signal(10);
  readonly skip = linkedSignal(() => {
    this.filterForm.search().value()
    return 0;
  });

  private readonly rawResource = rxResource({
    params: () => ({
      q: this.filterForm.search().value().trim(),
      limit: this.limit(),
      skip: this.skip(),
    }),
    stream: ({ params }) => this.productService.getAllProducts(params),
  });

  readonly catalog = withPreviousValue(this.rawResource);

  readonly products = computed(() => this.catalog.hasValue() ? this.catalog.value().products : []);
  readonly total = computed(() => this.catalog.hasValue() ? this.catalog.value().total : 0);
  readonly isRefreshing = computed(() => this.catalog.isLoading() && this.products().length > 0);

  nextPage(): void {
    if (this.skip() + this.limit() < this.total()) {
      this.skip.update((v) => v + this.limit());
    }
  }

  retry(): void {
    this.rawResource.reload();
  }
}
