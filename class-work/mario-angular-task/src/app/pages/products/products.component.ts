import { Component, OnInit, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { ProductService } from '../../services/product.service';
import { Product } from '../../core/auth/models/product';
import { WishlistService } from '../../services/wishlist.service';
import { AuthService } from '../../core/auth/services/auth.service';
import { AddToCartComponent } from '../addtocart/addtocart';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, AddToCartComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.scss'
})
export class ProductsComponent implements OnInit {

  private productService = inject(ProductService);
  private wishlistService = inject(WishlistService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  allProducts = signal<Product[]>([]);

  pageSize = signal(16);
  sortBy = signal('default');
  currentPage = signal(1);
  searchTerm = signal('');

  ngOnInit(): void {
    this.productService.getProducts().subscribe(products => {
      this.allProducts.set(products);
    });

    this.route.queryParams.subscribe(params => {
      this.searchTerm.set(params['search'] || '');
      this.currentPage.set(1);
    });
  }

  filteredProducts = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();

    if (!term) {
      return this.allProducts();
    }

    return this.allProducts().filter(p =>
      p.title.toLowerCase().includes(term)
    );
  });

  sortedProducts = computed(() => {
    const products = [...this.filteredProducts()];
    const sort = this.sortBy();

    switch (sort) {
      case 'price-asc':
        return products.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return products.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return products.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return products;
    }
  });

  pagedProducts = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    return this.sortedProducts().slice(start, start + this.pageSize());
  });

  pageNumbers = computed(() => {
    const total = Math.ceil(this.sortedProducts().length / this.pageSize());
    return Array.from({ length: total }, (_, i) => i + 1);
  });

  maxPage = computed(() => this.pageNumbers().length);

  startIndex = computed(() => (this.currentPage() - 1) * this.pageSize());

  endIndex = computed(() =>
    Math.min(this.startIndex() + this.pageSize(), this.sortedProducts().length)
  );

  onPageSizeChange(value: number): void {
    this.pageSize.set(Number(value));
    this.currentPage.set(1);
  }

  onSortChange(value: string): void {
    this.sortBy.set(value);
    this.currentPage.set(1);
  }

  goToPage(page: number): void {
    const max = this.maxPage();
    if (page < 1 || page > max) {
      return;
    }
    this.currentPage.set(page);
  }

  nextPage(): void {
    const next = this.currentPage() + 1;
    if (next > this.maxPage()) {
      return;
    }
    this.currentPage.set(next);
  }

  prevPage(): void {
    const prev = this.currentPage() - 1;
    if (prev < 1) {
      return;
    }
    this.currentPage.set(prev);
  }

  onAddToWishlist(product: Product): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login'], {
        queryParams: { returnUrl: '/products' }
      });
      return;
    }

    this.wishlistService.addToWishlist({
      id: String(product.id),
      name: product.title,
      price: product.price,
      image: product.image
    });
    alert(`${product.title} added to wishlist!`);
  }

}