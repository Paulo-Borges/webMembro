import { Routes } from '@angular/router';
import { Cadastro } from './pages/cadastro/cadastro';
import { Home } from './pages/home/home';
import { Editar } from './pages/editar/editar';
import { Detalhes } from './pages/detalhes/detalhes';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'cadastro', component: Cadastro },
  { path: 'home', component: Home },
  { path: 'editar/:id', component: Editar },
  { path: 'detalhes/:id', component: Detalhes },
];
