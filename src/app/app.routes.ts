import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Calibres } from './calibres/calibres';
import { authGuard } from './auth.guard';

export const routes: Routes = [
   { path: '', component: Login },
   { path: 'login', component: Login },
   {path:"calibres", component:Calibres,canActivate:[authGuard]}
];
