import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class FooterComponent {

  email = '';

  onSubscribe(): void {
    if (!this.email) {
      return;
    }
    // hook this up to your newsletter/subscribe service
    console.log('Subscribing email:', this.email);
    this.email = '';
  }

}