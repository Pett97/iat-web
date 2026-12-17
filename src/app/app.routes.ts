import { Routes } from '@angular/router';
import { Alunos } from './alunos/alunos';
import { Armas } from './armas/armas';
import { authGuard } from './auth.guard';
import { Calibres } from './calibres/calibres';
import { Embalagens } from './embalagens/embalagens';
import { Layout } from './layout/layout';
import { Login } from './login/login';
import { Lotes } from './lotes/lotes';
import { Marcas } from './marcas/marcas';
import { Municoes } from './municoes/municoes';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: '', pathMatch: 'full', component: Login },
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    children: [
      { path: 'alunos', component: Alunos },
      { path: 'armas', component: Armas },
      { path: 'calibres', component: Calibres },
      { path: 'marcas', component: Marcas },
      { path: 'municoes', component: Municoes },
      { path: 'lotes', component: Lotes },
      { path: 'embalagens', component: Embalagens },
    ],
  },
];
