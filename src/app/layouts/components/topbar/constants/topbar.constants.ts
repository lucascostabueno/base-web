import {
  TopbarNotification,
  TopbarUser,
} from '@layouts/components/topbar/models/topbar.model';

export const TOPBAR_CONSTANTS = {
  DROPDOWN_SELECTOR: '[data-topbar-dropdown]',
  DROPDOWNS: {
    NOTIFICATIONS: 'notifications',
    USER: 'user',
  },
  NOTIFICATION_GROUPS: {
    TODAY: 'Hoje',
    YESTERDAY: 'Ontem',
  },
  MESSAGES: {
    SIMULATED_LOGOUT: 'Logout simulado para:',
  },
} as const;

export const MOCK_TOPBAR_USER: TopbarUser = {
  name: 'Lucas Silva',
  role: 'Administrador',
  avatarUrl: 'assets/images/users/user-6.jpg',
};

export const MOCK_TOPBAR_NOTIFICATIONS: TopbarNotification[] = [
  {
    id: 1,
    title: 'Datacorp',
    message: 'Caleb Flakelar comentou em Admin',
    timeLabel: '1 min atrás',
    group: TOPBAR_CONSTANTS.NOTIFICATION_GROUPS.TODAY,
    read: false,
    icon: 'mgc_message_3_line',
    iconBgClass: 'bg-primary',
  },
  {
    id: 2,
    title: 'Admin',
    message: 'Novo usuário cadastrado no sistema',
    timeLabel: '1 hr atrás',
    group: TOPBAR_CONSTANTS.NOTIFICATION_GROUPS.TODAY,
    read: false,
    icon: 'mgc_user_add_line',
    iconBgClass: 'bg-info',
  },
  {
    id: 3,
    title: 'Cristina Pride',
    message: 'Olá, como vai? Sobre a nossa próxima reunião...',
    timeLabel: '1 dia atrás',
    group: TOPBAR_CONSTANTS.NOTIFICATION_GROUPS.TODAY,
    read: true,
    avatarUrl: 'assets/images/users/avatar-2.jpg',
  },
  {
    id: 4,
    title: 'Datacorp',
    message: 'Atualização concluída com sucesso',
    group: TOPBAR_CONSTANTS.NOTIFICATION_GROUPS.YESTERDAY,
    read: true,
    icon: 'mgc_message_1_line',
    iconBgClass: 'bg-primary',
  },
  {
    id: 5,
    title: 'Karen Robinson',
    message: 'Novo colaborador vinculado à empresa matriz',
    group: TOPBAR_CONSTANTS.NOTIFICATION_GROUPS.YESTERDAY,
    read: true,
    avatarUrl: 'assets/images/users/avatar-4.jpg',
  },
];
