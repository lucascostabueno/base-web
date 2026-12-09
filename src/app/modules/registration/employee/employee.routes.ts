import { Routes } from '@angular/router';
import { createCrudRoutes } from '@core/router/crud-routes.util';
import { EmployeeFormComponent } from './employee-form/employee-form.component';
import { EmployeeListComponent } from './employee-list/employee-list.component';

export const EMPLOYEE_ROUTES: Routes = createCrudRoutes(
  {
    list: EmployeeListComponent,
    form: EmployeeFormComponent,
  },
  {
    moduleLabel: 'Cadastros',
    pluralLabel: 'Colaboradores',
    singularLabel: 'Colaborador',
    baseRoute: '/cadastros/colaboradores',
  },
);
