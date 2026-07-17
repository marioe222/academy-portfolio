import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { passwordMatchValidator } from '../../validators/password-match.validator';
import { passwordValidator } from '../../validators/password.validator';
import { AuthService } from '../../core/auth/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class RegisterComponent implements OnInit {

  registerForm!: FormGroup;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group(
      {
        username: ['', [Validators.required, Validators.minLength(3)]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6), passwordValidator]],
        confirmPassword: ['', [Validators.required]]
      },
      {
        validators: [passwordMatchValidator]
      }
    );
  }

  submit(): void {
    if (this.registerForm.invalid) {
      return;
    }

    this.errorMessage = '';
    const registerData = this.registerForm.value;

    this.authService.register(registerData)
      .subscribe({
        next: (response) => {
          console.log('Registration successful', response);
          this.router.navigate(['/login']);
        },

        error: () => {
          this.errorMessage = 'Registration failed. Please try again.';
        }
      });
  }

}