import { Component, inject, signal, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../../services/cart.service';
import { AuthService } from '../../../core/auth/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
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

  searchOpen = signal(false);
  searchTerm = signal('');

  @ViewChild('searchInput') searchInputRef?: ElementRef<HTMLInputElement>;

  toggleSearch(): void {
    this.searchOpen.update(open => !open);

    if (this.searchOpen()) {
      setTimeout(() => {
        this.searchInputRef?.nativeElement.focus();
      });
    }
  }

  onSearchSubmit(): void {
    const term = this.searchTerm().trim();

    if (!term) {
      return;
    }

    this.router.navigate(['/products'], { queryParams: { search: term } });
    this.searchOpen.set(false);
    this.searchTerm.set('');
  }

  onCartClick(): void {
    this.cartService.toggleSidebar();
  }

  onLogout(): void {
    this.authService.logout();
  }

}