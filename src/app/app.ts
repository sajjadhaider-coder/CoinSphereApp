import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Home } from './home/home';

@Component({
  selector: 'app-root',
  standalone: true, // ✅ Needed for imports to work
  imports: [RouterOutlet, Header],
    template: `
    <app-header></app-header>
    <router-outlet></router-outlet>
  `,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('CoinSphereApp');
}
