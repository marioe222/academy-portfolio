import { Routes } from '@angular/router';
import { adminGuard } from './core/auth/guards/admin.guard';
import { authGuard } from './core/auth/guards/auth-guard';
import { noAuthGuard } from './core/auth/guards/no-auth.guard';


export const routes: Routes = [

  {
    path: 'login',
    canActivate: [noAuthGuard],
    loadComponent: () =>
      import('./pages/login/login.component')
        .then(m => m.LoginComponent)
  },

  {
    path: 'register',
    canActivate: [noAuthGuard],
    loadComponent: () =>
      import('./pages/register/register')
        .then(m => m.RegisterComponent)
  },

  {
    path: '',
    loadComponent: () =>
      import('./shared/components/layout/layout')
        .then(m => m.LayoutComponent),

    children: [

      {
        path: '',
        loadComponent: () =>
          import('./pages/home/home')
            .then(m => m.Home)
      },

      {
        path: 'products',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./pages/products/products.component')
            .then(m => m.ProductsComponent)
      },

      {
        path: 'products/:id',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./pages/single-product-view/single-product-view')
            .then(m => m.SingleProductViewComponent)
      },

      {
        path: 'cart',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./pages/cart/cart')
            .then(m => m.CartComponent)
      },

      {
        path: 'contact',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./pages/contact/contact')
            .then(m => m.ContactComponent)
      },

      {
        path: 'checkout',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./pages/checkout/checkout')
            .then(m => m.CheckoutComponent)
      },

      {
        path: 'wishlist',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./pages/wishlist/wishlist')
            .then(m => m.WishlistComponent)
      },

      {
        path: 'admin',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./pages/admin/admin')
            .then(m => m.AdminComponent)
      },

      {
        path: 'about',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./pages/about/about')
            .then(m => m.AboutComponent)
      }

    ]

  },

  { path: '**', redirectTo: '' }

];