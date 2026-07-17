import { Injectable, signal, computed } from '@angular/core';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private items = signal<CartItem[]>([]);

  // Sidebar state
  isSidebarOpen = signal(false);

  // Derived state
  cartItems = computed(() => this.items());

  cartCount = computed(() =>
    this.items().reduce((total, item) => total + item.quantity, 0)
  );

  cartTotal = computed(() =>
    this.items().reduce((total, item) => total + item.price * item.quantity, 0)
  );

  // Cart actions
  addToCart(item: Omit<CartItem, 'quantity'>): void {
    this.items.update(current => {
      const existing = current.find(i => i.id === item.id);

      if (existing) {
        return current.map(i =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [...current, { ...item, quantity: 1 }];
    });
  }

  removeFromCart(id: string): void {
    this.items.update(current =>
      current.filter(i => i.id !== id)
    );
  }

  updateQuantity(id: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(id);
      return;
    }

    this.items.update(current =>
      current.map(i =>
        i.id === id ? { ...i, quantity } : i
      )
    );
  }

  // Sidebar actions
  toggleSidebar(): void {
    this.isSidebarOpen.update(open => !open);
  }

  openSidebar(): void {
    this.isSidebarOpen.set(true);
  }

  closeSidebar(): void {
    this.isSidebarOpen.set(false);
  }

}