import { Component, Input, inject } from '@angular/core';
import { Router } from '@angular/router';

import { Product } from '../../core/auth/models/product';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../core/auth/services/auth.service';

@Component({
  selector: 'app-add-to-cart',
  standalone: true,
  templateUrl: './add-to-cart.html',
  styleUrl: './add-to-cart.scss'
})
export class AddToCartComponent {

  @Input({ required: true }) product!: Product;

  private cartService = inject(CartService);
  private authService = inject(AuthService);
  private router = inject(Router);

  onAddToCart(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login'], {
        queryParams: { returnUrl: `/products/${this.product.id}` }
      });
      return;
    }

    this.cartService.addToCart({
      id: String(this.product.id),
      name: this.product.title,
      price: this.product.price,
      image: this.product.image
    });

    alert(`${this.product.title} added to cart!`);
  }

}