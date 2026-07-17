import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss'
})
export class CheckoutComponent {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  cartService = inject(CartService);

  billingForm: FormGroup = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    companyName: [''],
    country: ['Sri Lanka', Validators.required],
    streetAddress: ['', Validators.required],
    townCity: ['', Validators.required],
    province: ['Western Province', Validators.required],
    zipCode: ['', Validators.required],
    phone: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    additionalInfo: [''],
    paymentMethod: ['direct-bank-transfer', Validators.required]
  });

  placeOrder(): void {
    if (this.billingForm.invalid) {
      this.billingForm.markAllAsTouched();
      return;
    }

    const orderData = {
      billing: this.billingForm.value,
      items: this.cartService.cartItems(),
      total: this.cartService.cartTotal()
    };

    // hook this up to your order/payment service
    console.log('Placing order:', orderData);

    // clear cart and redirect after a successful order
    this.router.navigate(['/']);
  }

}