import { Component, Input, inject } from '@angular/core';

import { Product } from '../../core/auth/models/product';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-add-to-cart',
  standalone: true,
  templateUrl: './add-to-cart.html',
  styleUrl: './add-to-cart.scss'
})
export class AddToCartComponent {

  @Input({ required: true }) product!: Product;

  private cartService = inject(CartService);

  onAddToCart(): void {
    this.cartService.addToCart({
      id: String(this.product.id),
      name: this.product.title,
      price: this.product.price,
      image: this.product.image
    });

    alert(`${this.product.title} added to cart!`);
  }

}