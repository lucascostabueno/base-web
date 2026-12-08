import { SidenavSection } from '../models/sidenav.model';

export const SIDENAV_SECTIONS: readonly SidenavSection[] = [
  {
    title: 'Menu',
    items: [
      {
        key: 'dashboard',
        label: 'Dashboard',
        icon: 'mgc_home_3_line',
        route: '/dashboard',
      },
    ],
  },
  {
    title: 'Apps',
    items: [
      {
        key: 'cadastros',
        label: 'Cadastros',
        icon: 'mgc_folder_2_line',
        children: [
          {
            label: 'Colaboradores',
            route: '/cadastros/colaboradores',
          },
        ],
      },
      {
        key: 'configuracoes',
        label: 'Configurações',
        icon: 'mgc_settings_3_line',
        children: [
          {
            label: 'Perfis',
            route: '/configuracoes/perfis',
          },
          {
            label: 'Usuários',
            route: '/configuracoes/usuarios',
          },
          {
            label: 'Empresas',
            route: '/configuracoes/empresas',
          },
        ],
      },
    ],
  },
] as const;
