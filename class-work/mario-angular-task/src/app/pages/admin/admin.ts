import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin.html',
  styleUrl: './admin.scss'
})
export class AdminComponent {

  stats = [
    { label: 'Total Orders', value: 128 },
    { label: 'Total Products', value: 32 },
    { label: 'Total Customers', value: 540 },
    { label: 'Revenue', value: 'Rs. 4,250,000' }
  ];

}