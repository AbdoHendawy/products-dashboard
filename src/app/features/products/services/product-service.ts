import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { ProductData } from './products.data';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private http = inject(HttpClient);
  private STORAGE_KEY = 'products';

  private productsSubject = new BehaviorSubject<ProductData[]>([]);
  products$ = this.productsSubject.asObservable();

  constructor() {
    this.init();
  }

  /** load from localStorage or JSON */
  private init() {
    this.http
      .get<ProductData[]>('/data/products.json')
      .pipe(
        tap(products => {
          this.productsSubject.next(products);
          this.persist(products);
        })
      ).subscribe();
  }

  add(product: ProductData) {
    const updated = [product, ...this.productsSubject.value];
    this.updateState(updated);
  }

  update(product: ProductData) {
    const updated = this.productsSubject.value.map(p =>
      p.id === product.id ? product : p
    );
    this.updateState(updated);
  }

  delete(id: string) {
    const updated = this.productsSubject.value.filter(p => p.id !== id);
    this.updateState(updated);
  }

  private updateState(products: ProductData[]) {
    this.productsSubject.next(products);
    this.persist(products);
  }

  private persist(products: ProductData[]) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(products));
  }
}
