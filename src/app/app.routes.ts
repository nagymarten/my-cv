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
    title: 'HOME.IT.TITLE',
  },
  {
    path: 'handball',
    component: Handball,
    title: 'HOME.HANDBALL.TITLE',
  },
  {
    path: 'projects',
    component: Projects,
    title: 'NAV.PROJECTS',
  },
  {
    path: '**',
    component: NotFound,
    title: 'NOT_FOUND.TITLE',
  },
];
