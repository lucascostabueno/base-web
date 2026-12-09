import { Routes } from '@angular/router';
import { createCrudRoutes } from '@core/router/crud-routes.util';
import { UserListComponent } from './user-list/user-list.component';
import { UserFormComponent } from './user-form/user-form.component';

export const USER_ROUTES: Routes = createCrudRoutes(
  {
    list: UserListComponent,
    form: UserFormComponent,
  },
  {
    moduleLabel: 'Configurações',
    pluralLabel: 'Usuários',
    singularLabel: 'Usuário',
    baseRoute: '/configuracoes/usuarios',
  },
);
