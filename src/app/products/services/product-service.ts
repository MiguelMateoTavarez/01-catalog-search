import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { ProductQuery } from '../interfaces/product-query.interface';
import { Observable } from 'rxjs';
import { ProductList } from '../interfaces/product.interface';
import { environment } from '../../../environments/environment.development';

@Service()
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/products`;

  getAllProducts(query: ProductQuery): Observable<ProductList> {
    return this.http.get<ProductList>(`${this.url}/search`, {
      params: {
        q: query.q,
        limit: query.limit,
        skip: query.skip,
        select: 'title,description,price,rating,images',
      },
      timeout: 5000,
    });
  }
}
