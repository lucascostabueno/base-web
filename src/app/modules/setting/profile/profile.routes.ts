import { Routes } from '@angular/router';
import { createCrudRoutes } from '@core/router/crud-routes.util';
import { ProfileForm } from './profile-form/profile-form.component';
import { ProfileList } from './profile-list/profile-list.component';

export const PROFILE_ROUTES: Routes = createCrudRoutes(
  {
    list: ProfileList,
    form: ProfileForm,
  },
  {
    moduleLabel: 'Configurações',
    pluralLabel: 'Perfis',
    singularLabel: 'Perfil',
    baseRoute: '/configuracoes/perfis',
  },
);
