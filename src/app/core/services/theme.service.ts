import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface LayoutConfig {
  width: string;
  position: string;
}

export interface ThemeConfig {
  direction: string;
  theme: string;
  layout: LayoutConfig;
  topbar: { color: string };
  menu: { color: string };
  sidenav: { view: string };
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private isBrowser: boolean;

  public defaultConfig: ThemeConfig = {
    direction: 'ltr',
    theme: 'light',
    layout: {
      width: 'default',
      position: 'fixed'
    },
    topbar: { color: 'light' },
    menu: { color: 'light' },
    sidenav: { view: 'default' }
  };

  public config: ThemeConfig = JSON.parse(JSON.stringify(this.defaultConfig));

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
    if (this.isBrowser) {
      this.initConfig();
    }
  }

  private initConfig() {
    const html = document.documentElement;
    const savedConfig = sessionStorage.getItem('__CONFIG__');

    this.config.direction = html.getAttribute('dir') || this.defaultConfig.direction;
    this.config.theme = html.getAttribute('data-mode') || this.defaultConfig.theme;
    this.config.layout.width = html.getAttribute('data-layout-width') || this.defaultConfig.layout.width;
    this.config.layout.position = html.getAttribute('data-layout-position') || this.defaultConfig.layout.position;
    this.config.topbar.color = html.getAttribute('data-topbar-color') || this.defaultConfig.topbar.color;
    this.config.menu.color = html.getAttribute('data-menu-color') || this.defaultConfig.menu.color;
    this.config.sidenav.view = html.getAttribute('data-sidenav-view') || this.defaultConfig.sidenav.view;

    if (savedConfig !== null) {
      try {
        this.config = JSON.parse(savedConfig);
      } catch (e) {
        console.error('Erro ao processar configuração salva na sessão', e);
      }
    }

    this.applyConfig();
  }

  public applyConfig() {
    if (!this.isBrowser) return;

    const html = document.documentElement;

    html.setAttribute('dir', this.config.direction);
    html.setAttribute('data-mode', this.config.theme);
    html.setAttribute('data-layout-width', this.config.layout.width);
    html.setAttribute('data-layout-position', this.config.layout.position);
    html.setAttribute('data-topbar-color', this.config.topbar.color);
    html.setAttribute('data-menu-color', this.config.menu.color);

    if (window.innerWidth <= 1140) {
      html.setAttribute('data-sidenav-view', 'mobile');
    } else {
      html.setAttribute('data-sidenav-view', this.config.sidenav.view);
    }

    sessionStorage.setItem('__CONFIG__', JSON.stringify(this.config));
  }

  public setThemeMode(theme: 'light' | 'dark') {
    this.config.theme = theme;
    this.applyConfig();
  }
}
