import { ThemeConfig } from '@core/models/theme.model';

export const THEME_CONSTANTS = {
  STORAGE_KEY: '__CONFIG__',
  MOBILE_BREAKPOINT: 1140,
  MODES: {
    LIGHT: 'light',
    DARK: 'dark',
  },
  MESSAGES: {
    PARSE_CONFIG_ERROR: 'Erro ao processar configuração salva',
  },
  ATTRIBUTES: {
    DIR: 'dir',
    MODE: 'data-mode',
    LAYOUT_WIDTH: 'data-layout-width',
    LAYOUT_POSITION: 'data-layout-position',
    TOPBAR_COLOR: 'data-topbar-color',
    MENU_COLOR: 'data-menu-color',
    SIDENAV_VIEW: 'data-sidenav-view',
  },
  SIDENAV: {
    ENABLE_CLASS: 'sidenav-enable',
    BACKDROP_ID: 'sidenav-backdrop',
    BACKDROP_CLASSES:
      'transition-all fixed inset-0 z-40 bg-gray-900 bg-opacity-50 dark:bg-opacity-80',
    VIEWS: {
      DEFAULT: 'default',
      SM: 'sm',
      MOBILE: 'mobile',
      HIDDEN: 'hidden',
      HOVER: 'hover',
      HOVER_ACTIVE: 'hover-active',
    },
  },
} as const;

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  direction: 'ltr',
  theme: THEME_CONSTANTS.MODES.LIGHT,
  layout: {
    width: 'default',
    position: 'fixed',
  },
  topbar: { color: THEME_CONSTANTS.MODES.LIGHT },
  menu: { color: THEME_CONSTANTS.MODES.LIGHT },
  sidenav: { view: THEME_CONSTANTS.SIDENAV.VIEWS.DEFAULT },
};
