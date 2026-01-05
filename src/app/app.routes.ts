import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/module-federation';
import { loginGuard } from './core/guard/login.guard';
import { authGuard } from './core/guard/auth.guard';
import { REMOTES } from './remote.config';

export const routes: Routes = [
  {
    path: 'login',
    canMatch: [loginGuard],
    loadChildren: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: REMOTES.login.remoteEntry,
        exposedModule: REMOTES.login.exposedModule,
      }).then((m) => m.LOGIN_ROUTES),
  },
  {
    path: 'home',
    canMatch: [authGuard],
    loadChildren: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: REMOTES.home.remoteEntry,
        exposedModule: REMOTES.home.exposedModule,
      }).then((m) => m.HOME_ROUTES),
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login',
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
