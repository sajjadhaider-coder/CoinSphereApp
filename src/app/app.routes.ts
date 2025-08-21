import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { StableCoinList } from './components/stable-coin-list/stable-coin-list';
import { TradingBots } from './components/trading-bots/trading-bots';


export const routes: Routes = [
  //{ path: '', redirectTo: 'home', pathMatch: 'full' }, // redirect empty path
  { path: '', component: Login },
  { path: 'home', component: Home },
  { path: 'stable-coin-list', component: StableCoinList },
  { path: 'login', component: Login },
  { path: 'trading-bots', component: TradingBots },
  
];
