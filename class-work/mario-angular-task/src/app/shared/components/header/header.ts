import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {

  private router = inject(Router);
  private cartService = inject(CartService);

  cartCount = this.cartService.cartCount;

  onSearchClick(): void {
    this.router.navigate(['/products'], { queryParams: { search: true } });
  }

  onCartClick(): void {
  this.cartService.toggleSidebar();
}

}