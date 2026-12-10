import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'employess',
    loadChildren: () =>
      import('./employee/employee.routes').then(m => m.employeeRoutes),
  },

  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'employess/dashboard',
  },
    {
  path: 'signal-forms-demo',
  loadComponent: () =>
    import('./employee/signal-forms-demo/signal-forms-demo')
      .then(m => m.SignalFormsDemo)
},
  
  {
    path: '**',
    redirectTo: 'employess/dashboard',
  },


];
