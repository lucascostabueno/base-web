import { isPlatformBrowser } from '@angular/common';
import {
  computed,
  DOCUMENT,
  inject,
  Injectable,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import {
  DEFAULT_THEME_CONFIG,
  THEME_CONSTANTS,
} from '@core/constants/theme.constants';
import { ThemeConfig, ThemeMode } from '@core/models/theme.model';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  public readonly defaultConfig: ThemeConfig =
    structuredClone(DEFAULT_THEME_CONFIG);

  public config: ThemeConfig = structuredClone(this.defaultConfig);

  private readonly themeState = signal<ThemeMode>(this.defaultConfig.theme);
  public readonly theme = this.themeState.asReadonly();
  public readonly isDarkMode = computed(
    () => this.themeState() === THEME_CONSTANTS.MODES.DARK,
  );

  constructor() {
    if (this.isBrowser) {
      this.initConfig();
    }
  }

  private initConfig(): void {
    const html = this.document.documentElement;
    const { ATTRIBUTES, MESSAGES, MODES, STORAGE_KEY } = THEME_CONSTANTS;
    const savedConfig = localStorage.getItem(STORAGE_KEY);

    this.config.direction =
      html.getAttribute(ATTRIBUTES.DIR) || this.defaultConfig.direction;
    this.config.theme =
      html.getAttribute(ATTRIBUTES.MODE) === MODES.DARK
        ? MODES.DARK
        : MODES.LIGHT;
    this.config.layout.width =
      html.getAttribute(ATTRIBUTES.LAYOUT_WIDTH) ||
      this.defaultConfig.layout.width;
    this.config.layout.position =
      html.getAttribute(ATTRIBUTES.LAYOUT_POSITION) ||
      this.defaultConfig.layout.position;
    this.config.topbar.color =
      html.getAttribute(ATTRIBUTES.TOPBAR_COLOR) ||
      this.defaultConfig.topbar.color;
    this.config.menu.color =
      html.getAttribute(ATTRIBUTES.MENU_COLOR) || this.defaultConfig.menu.color;
    this.config.sidenav.view =
      html.getAttribute(ATTRIBUTES.SIDENAV_VIEW) ||
      this.defaultConfig.sidenav.view;

    if (savedConfig !== null) {
      try {
        const parsed = JSON.parse(savedConfig) as Partial<ThemeConfig>;
        this.config = {
          ...this.config,
          ...parsed,
          layout: { ...this.config.layout, ...parsed.layout },
          topbar: { ...this.config.topbar, ...parsed.topbar },
          menu: { ...this.config.menu, ...parsed.menu },
          sidenav: { ...this.config.sidenav, ...parsed.sidenav },
        };
      } catch (e) {
        console.error(MESSAGES.PARSE_CONFIG_ERROR, e);
      }
    }

    this.applyConfig();
  }

  public applyConfig(): void {
    if (!this.isBrowser) return;

    const html = this.document.documentElement;
    const { ATTRIBUTES, MOBILE_BREAKPOINT, SIDENAV, STORAGE_KEY } =
      THEME_CONSTANTS;

    html.setAttribute(ATTRIBUTES.DIR, this.config.direction);
    html.setAttribute(ATTRIBUTES.MODE, this.config.theme);
    html.setAttribute(ATTRIBUTES.LAYOUT_WIDTH, this.config.layout.width);
    html.setAttribute(ATTRIBUTES.LAYOUT_POSITION, this.config.layout.position);
    html.setAttribute(ATTRIBUTES.TOPBAR_COLOR, this.config.topbar.color);
    html.setAttribute(ATTRIBUTES.MENU_COLOR, this.config.menu.color);

    if (window.innerWidth <= MOBILE_BREAKPOINT) {
      html.setAttribute(ATTRIBUTES.SIDENAV_VIEW, SIDENAV.VIEWS.MOBILE);
    } else {
      this.closeMobileSidenav();
      html.setAttribute(ATTRIBUTES.SIDENAV_VIEW, this.config.sidenav.view);
    }

    this.themeState.set(this.config.theme);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.config));
  }

  public toggleSidenav(): void {
    if (!this.isBrowser) return;

    const html = this.document.documentElement;
    const { ATTRIBUTES, SIDENAV } = THEME_CONSTANTS;
    const currentView = html.getAttribute(ATTRIBUTES.SIDENAV_VIEW);

    if (currentView === SIDENAV.VIEWS.MOBILE) {
      const isOpen = html.classList.toggle(SIDENAV.ENABLE_CLASS);
      this.toggleBackdrop(isOpen);
      return;
    }

    if (currentView === SIDENAV.VIEWS.HIDDEN) {
      this.config.sidenav.view = SIDENAV.VIEWS.DEFAULT;
    } else if (currentView === SIDENAV.VIEWS.HOVER) {
      this.config.sidenav.view = SIDENAV.VIEWS.HOVER_ACTIVE;
    } else if (currentView === SIDENAV.VIEWS.HOVER_ACTIVE) {
      this.config.sidenav.view = SIDENAV.VIEWS.HOVER;
    } else {
      this.config.sidenav.view =
        currentView === SIDENAV.VIEWS.SM
          ? SIDENAV.VIEWS.DEFAULT
          : SIDENAV.VIEWS.SM;
    }

    this.applyConfig();
  }

  public closeMobileSidenav(): void {
    if (!this.isBrowser) return;

    this.document.documentElement.classList.remove(
      THEME_CONSTANTS.SIDENAV.ENABLE_CLASS,
    );
    this.toggleBackdrop(false);
  }

  private toggleBackdrop(show: boolean): void {
    const { BACKDROP_ID, BACKDROP_CLASSES } = THEME_CONSTANTS.SIDENAV;
    const existing = this.document.getElementById(BACKDROP_ID);

    if (!show) {
      existing?.remove();
      return;
    }

    if (existing) {
      return;
    }

    const backdrop = this.document.createElement('div');
    backdrop.id = BACKDROP_ID;
    backdrop.className = BACKDROP_CLASSES;
    backdrop.addEventListener('click', () => this.closeMobileSidenav());
    this.document.body.appendChild(backdrop);
  }

  public setThemeMode(theme: ThemeMode): void {
    this.config.theme = theme;
    this.config.topbar.color = theme;
    this.config.menu.color = theme;
    this.applyConfig();
  }

  public toggleThemeMode(): void {
    const { DARK, LIGHT } = THEME_CONSTANTS.MODES;
    this.setThemeMode(this.config.theme === DARK ? LIGHT : DARK);
  }
}
