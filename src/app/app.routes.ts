import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { NotFound } from './features/not-found/not-found';
import { Projects } from './features/projects/projects';
import { It } from './features/it/it';
import { Handball } from './features/handball/handball';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    pathMatch: 'full',
  },
  {
    path: 'it',
    component: It,
  },
  {
    path: 'handball',
    component: Handball,
  },
  {
    path: 'projects',
    component: Projects,
  },
  {
    path: '**',
    component: NotFound,
  },
];
