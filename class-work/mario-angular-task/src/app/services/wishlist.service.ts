import { Injectable, signal, computed } from '@angular/core';

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
}

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  private items = signal<WishlistItem[]>([]);

  wishlistItems = computed(() => this.items());
  wishlistCount = computed(() => this.items().length);

  addToWishlist(item: WishlistItem): void {
    this.items.update(current => {
      if (current.find(i => i.id === item.id)) {
        return current; // already in wishlist, don't duplicate
      }
      return [...current, item];
    });
  }

  removeFromWishlist(id: string): void {
    this.items.update(current => current.filter(i => i.id !== id));
  }

  toggleWishlist(item: WishlistItem): void {
    if (this.isInWishlist(item.id)) {
      this.removeFromWishlist(item.id);
    } else {
      this.addToWishlist(item);
    }
  }

  isInWishlist(id: string): boolean {
    return this.items().some(i => i.id === id);
  }

  clearWishlist(): void {
    this.items.set([]);
  }

}