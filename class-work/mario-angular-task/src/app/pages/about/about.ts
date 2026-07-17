import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent {

  stats = [
    { value: '15+', label: 'Years of Experience' },
    { value: '32', label: 'Furniture Products' },
    { value: '540+', label: 'Happy Customers' },
    { value: '99%', label: 'Satisfaction Rate' }
  ];

}