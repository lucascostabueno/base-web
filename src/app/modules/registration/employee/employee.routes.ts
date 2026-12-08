import { Routes } from '@angular/router';
import { createCrudRoutes } from '@core/router/crud-routes.util';
import { EmployeeForm } from './employee-form/employee-form.component';
import { EmployeeList } from './employee-list/employee-list.component';

export const EMPLOYEE_ROUTES: Routes = createCrudRoutes({
  list: EmployeeList,
  form: EmployeeForm,
});
