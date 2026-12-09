export type ThemeMode = 'light' | 'dark';

export interface LayoutConfig {
  width: string;
  position: string;
}

export interface ThemeConfig {
  direction: string;
  theme: ThemeMode;
  layout: LayoutConfig;
  topbar: { color: string };
  menu: { color: string };
  sidenav: { view: string };
}
