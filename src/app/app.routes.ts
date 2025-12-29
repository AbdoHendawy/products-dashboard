import { Routes } from '@angular/router';
import { ProductsList } from './features/products/products-list/products-list';
import { AuthGuard } from './core/guards/auth.guard';
import { Login } from './features/auth/login/login';
import { GuestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: Login,
    canActivate: [GuestGuard]
  },
  {
    path: 'products',
    component: ProductsList,
    canActivate: [AuthGuard]
  }
];

