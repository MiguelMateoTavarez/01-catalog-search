import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../environments/environment.development';
import { ProductList } from './interfaces/product.interface';
import { Observable } from 'rxjs';

export interface ProductSearchParams {
  q?: string;
  limit?: number;
  skip?: number;
}

@Service()
export class ProductService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/products`;

  getAllProducts(filters: ProductSearchParams = {}): Observable<ProductList> {
    return this.http.get<ProductList>(`${this.url}/search`, {
      params: {
        q:filters.q ?? '',
        limit: filters.limit ?? 10,
        skip: filters.skip ?? 0,
        select: 'title,rating,tags,price,images',
      },
      responseType: 'json',
    });
  }
}
