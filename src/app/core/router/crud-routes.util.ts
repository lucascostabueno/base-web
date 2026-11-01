import { Routes } from '@angular/router';

export interface CrudComponents {
  list: any;
  form: any;
}

export function createCrudRoutes(components: CrudComponents): Routes {
  return [
    {
      path: '',
      component: components.list
    },
    {
      path: 'novo',
      component: components.form
    },
    {
      path: ':id/editar',
      component: components.form
    },
    {
      path: ':id',
      component: components.form
    }
  ];
}
