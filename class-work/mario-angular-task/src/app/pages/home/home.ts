import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ProductService } from '../../services/product.service';
import { Product } from '../../core/auth/models/product';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {

  private productService = inject(ProductService);

  featuredProduct = signal<Product | null>(null);
  categoryPicks = signal<Product[]>([]);
  topPicks = signal<Product[]>([]);
  newArrival = signal<Product | null>(null);

  ngOnInit(): void {
    this.productService.getProducts().subscribe(products => {
      this.featuredProduct.set(products[0] ?? null);
      this.categoryPicks.set(products.slice(1, 3));
      this.topPicks.set(products.slice(3, 7));
      this.newArrival.set(products[7] ?? null);
    });
  }

}