import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WishlistService, WishlistItem } from '../../services/wishlist.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.scss'
})
export class WishlistComponent {

  wishlistService = inject(WishlistService);
  private cartService = inject(CartService);

  onAddToCart(item: WishlistItem): void {
    this.cartService.addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image
    });

    alert(`${item.name} added to cart!`);
  }

  onRemove(id: string): void {
    this.wishlistService.removeFromWishlist(id);
  }

}