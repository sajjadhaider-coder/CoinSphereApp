import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

    constructor(private router: Router) {}

  goToHome() {
    this.router.navigate(['/home']); // Navigate to Home page
  }
}
