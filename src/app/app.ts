import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormField } from '@angular/forms/signals';
import { CatalogSearchStore } from './catalog-search-store';

@Component({
  imports: [CurrencyPipe, FormField],
  providers: [CatalogSearchStore],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('catalog-search');
  protected readonly store = inject(CatalogSearchStore);
}
