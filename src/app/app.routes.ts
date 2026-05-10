import { Routes } from '@angular/router';
import { TradingPageComponent } from './features/market/trading-page/trading-page.component';
import { DashboardPageComponent } from './features/dashboard/dashboard-page.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardPageComponent },
  { path: 'market', component: TradingPageComponent },
  { path: '**', redirectTo: 'dashboard' },
];
