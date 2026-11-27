import { Routes } from '@angular/router';

const productRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/product-list')
  }
];

export default productRoutes;
