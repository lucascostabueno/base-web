import { Routes } from '@angular/router';
import { createCrudRoutes } from '@core/router/crud-routes.util';
import { CompanyForm } from './company-form/company-form.component';
import { CompanyList } from './company-list/company-list.component';

export const COMPANY_ROUTES: Routes = createCrudRoutes(
  {
    list: CompanyList,
    form: CompanyForm,
  },
  {
    moduleLabel: 'Configurações',
    pluralLabel: 'Empresas',
    singularLabel: 'Empresa',
    baseRoute: '/configuracoes/empresas',
  },
);
