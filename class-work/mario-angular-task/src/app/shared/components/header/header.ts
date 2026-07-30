import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../../services/cart.service';
import { AuthService } from '../../../core/auth/services/auth.service';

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
  private authService = inject(AuthService);

  cartCount = this.cartService.cartCount;
  isLoggedIn = this.authService.isLoggedIn;

  onSearchClick(): void {
    this.router.navigate(['/products'], { queryParams: { search: true } });
  }

  onCartClick(): void {
    this.cartService.toggleSidebar();
  }

  onLogout(): void {
    this.authService.logout();
  }

}