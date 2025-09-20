import { Component } from '@angular/core';
import { Scholar } from './scholar/scholar';
import { Admin } from './admin/admin';
import { Tutor } from './tutor/tutor';

@Component({
  selector: 'app-content',
  imports: [Scholar, Tutor, Admin],
  templateUrl: './content.html',
  styleUrl: './content.scss'
})
export class Content {
  userData: any;
  accountType: 'admin' | 'scholar' | 'tutor' = 'scholar';

  constructor() {
    this.userData = JSON.parse(localStorage.getItem('user') || '{}');

    if (this.userData && this.userData.token) {
      const timeToken = Number(this.userData.token.split('-')[0]);
      this.checkTokenExpiry(timeToken);
    } else {
      this.logout();
      
    }
    console.log('User data from localStorage:', this.userData);
  }

  checkTokenExpiry(tokenTime: number) {
    const nowSeconds = Math.floor(Date.now() / 1000);
    const secondsPassed = nowSeconds - tokenTime;
    const oneHour = 60 * 60;

    if (secondsPassed >= oneHour) {
      this.logout();
    } else {
      setTimeout(() => this.logout, (oneHour - secondsPassed) * 1000);
    }
  }

  logout() {
    localStorage.removeItem('user');
    window.location.href = '/auth'; // or use router if available
  }
}
