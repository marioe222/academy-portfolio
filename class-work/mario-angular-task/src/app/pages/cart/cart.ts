import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class CartComponent {

  cartService = inject(CartService);

  onQuantityChange(id: string, event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    this.cartService.updateQuantity(id, value);
  }



}