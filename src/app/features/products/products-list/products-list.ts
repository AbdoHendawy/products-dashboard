import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/services/auth-service';
import { ProductData } from '../services/products.data';
import { ProductsService } from '../services/product-service';
import { SweetalertService } from '../../../shared/services/sweetalert/sweetalert.service';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products-list.html',
  styleUrl: './products-list.scss',
})
export class ProductsList {
  private auth = inject(AuthService);
  private router = inject(Router);
  private sweetalert = inject(SweetalertService);
  private productsService = inject(ProductsService);

  products$ = this.productsService.products$;

  name = '';
  price: number | null = null;
  stock: number | null = null;
  editingId: string | null = null;
  editName = '';
  editPrice: number | null = null;
  editStock: number | null = null;

  addProduct() {
    if (!this.name || this.price == null || this.stock == null) return;

    const product: ProductData = {
      id: Date.now().toString(),
      name: this.name.trim(),
      price: this.price,
      stock: this.stock,
    };

    this.productsService.add(product);

    this.name = '';
    this.price = null;
    this.stock = null;
  }

  deleteProduct(id: string) {
    this.sweetalert.deleteBtn().then((result) => {
      if (result.confirmed) {
        this.productsService.delete(id);
      }
    });
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  startEdit(product: any) {
    this.editingId = product.id;
    this.editName = product.name;
    this.editPrice = product.price;
    this.editStock = product.stock;
  }

  saveEdit() {
    if (!this.editingId) return;
    const updated = {
      id: this.editingId,
      name: (this.editName || '').trim(),
      price: Number(this.editPrice) || 0,
      stock: Number(this.editStock) || 0,
    };
    this.productsService.update(updated);
    this.cancelEdit();
  }

  cancelEdit() {
    this.editingId = null;
    this.editName = '';
    this.editPrice = null;
    this.editStock = null;
  }

  trackById(_index: number, item: any) {
    return item.id;
  }
}
