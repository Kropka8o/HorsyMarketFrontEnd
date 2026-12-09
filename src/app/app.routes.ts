import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
    import('./home/home').then((m) => m.Home),
  },
  {
    path: 'post/create',
    loadComponent: () =>
      import('./post/create-post/create-post').then((m) => m.CreatePost),
  }
];
