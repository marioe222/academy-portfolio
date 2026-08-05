import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { ProductService } from '../../services/product.service';
import { Product } from '../../core/auth/models/product';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { AuthService } from '../../core/auth/services/auth.service';

@Component({
  selector: 'app-single-product-view',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './single-product-view.html',
  styleUrl: './single-product-view.scss'
})
export class SingleProductViewComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  private wishlistService = inject(WishlistService);
  private authService = inject(AuthService);

  product = signal<Product | null>(null);
  relatedProducts = signal<Product[]>([]);

  quantity = signal(1);
  selectedSize = signal('L');
  selectedColor = signal('#711515ff');
  activeTab = signal<'description' | 'additional' | 'reviews'>('description');

  sizes = ['L', 'XL', 'XS'];
  colors = ['#711515ff', '#000000', '#c9a35d'];

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      if (!id) {
        return;
      }

      this.productService.getProductById(id).subscribe(data => {
        this.product.set(data);
      });

      this.productService.getProducts().subscribe(all => {
        this.relatedProducts.set(
          all.filter(p => p.id !== id).slice(0, 4)
        );
      });
    });
  }

  isInWishlist = computed(() => {
    const current = this.product();
    if (!current) {
      return false;
    }
    return this.wishlistService.isInWishlist(String(current.id));
  });

  increaseQuantity(): void {
    this.quantity.update(q => q + 1);
  }

  decreaseQuantity(): void {
    this.quantity.update(q => (q > 1 ? q - 1 : 1));
  }

  selectSize(size: string): void {
    this.selectedSize.set(size);
  }

  selectColor(color: string): void {
    this.selectedColor.set(color);
  }

  setTab(tab: 'description' | 'additional' | 'reviews'): void {
    this.activeTab.set(tab);
  }

  private redirectToLogin(): void {
    const current = this.product();
    const returnUrl = current ? `/products/${current.id}` : '/products';

    this.router.navigate(['/login'], {
      queryParams: { returnUrl }
    });
  }

  onAddToCart(): void {
    if (!this.authService.isAuthenticated()) {
      this.redirectToLogin();
      return;
    }

    const current = this.product();
    if (!current) {
      return;
    }

    for (let i = 0; i < this.quantity(); i++) {
      this.cartService.addToCart({
        id: String(current.id),
        name: current.title,
        price: current.price,
        image: current.image
      });
    }

    alert(`${current.title} added to cart!`);
  }

  onToggleWishlist(): void {
    if (!this.authService.isAuthenticated()) {
      this.redirectToLogin();
      return;
    }

    const current = this.product();
    if (!current) {
      return;
    }

    const wasInWishlist = this.wishlistService.isInWishlist(String(current.id));

    this.wishlistService.toggleWishlist({
      id: String(current.id),
      name: current.title,
      price: current.price,
      image: current.image
    });

    alert(wasInWishlist
      ? `${current.title} removed from wishlist.`
      : `${current.title} added to wishlist!`
    );
  }

  starsArray(rate: number): number[] {
    return Array.from({ length: 5 }, (_, i) => (i < Math.round(rate) ? 1 : 0));
  }

}