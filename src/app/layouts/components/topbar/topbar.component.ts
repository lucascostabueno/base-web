import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThemeService } from '@core/services/theme.service';
import { TopbarNotificationsComponent } from '@layouts/components/topbar/components/topbar-notifications/topbar-notifications.component';
import { TopbarUserMenuComponent } from '@layouts/components/topbar/components/topbar-user-menu/topbar-user-menu.component';
import {
  MOCK_TOPBAR_NOTIFICATIONS,
  MOCK_TOPBAR_USER,
  TOPBAR_CONSTANTS,
} from '@layouts/components/topbar/constants/topbar.constants';
import {
  TopbarDropdown,
  TopbarNotification,
  TopbarUser,
} from '@layouts/components/topbar/models/topbar.model';
import { AuthService } from '@modules/auth/services/auth.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:fullscreenchange)': 'onFullscreenChange()',
    '(document:keydown.escape)': 'closeDropdowns()',
    '(document:keydown.f11)': 'onF11Keydown($event)',
  },
  imports: [RouterLink, TopbarNotificationsComponent, TopbarUserMenuComponent],
  selector: 'app-topbar',
  styleUrl: './topbar.component.scss',
  templateUrl: './topbar.component.html',
})
export class TopbarComponent {
  private readonly document = inject(DOCUMENT);
  private readonly themeService = inject(ThemeService);
  private readonly authService = inject(AuthService);

  protected readonly dropdowns = TOPBAR_CONSTANTS.DROPDOWNS;
  protected readonly isDarkMode = this.themeService.isDarkMode;
  protected readonly isFullscreen = signal(
    Boolean(this.document.fullscreenElement),
  );
  protected readonly activeDropdown = signal<TopbarDropdown>(null);

  // Dados simulados (substituir por services integrados à API posteriormente)
  protected readonly currentUser = signal<TopbarUser>(MOCK_TOPBAR_USER);
  protected readonly notifications = signal<TopbarNotification[]>(
    MOCK_TOPBAR_NOTIFICATIONS,
  );

  protected toggleSidenav(): void {
    this.themeService.toggleSidenav();
  }

  protected toggleThemeMode(): void {
    this.themeService.toggleThemeMode();
  }

  protected toggleDropdown(dropdown: Exclude<TopbarDropdown, null>): void {
    this.activeDropdown.update((current) =>
      current === dropdown ? null : dropdown,
    );
  }

  protected closeDropdowns(): void {
    this.activeDropdown.set(null);
  }

  protected markNotificationAsRead(id: number): void {
    this.notifications.update((list) =>
      list.map((item) => (item.id === id ? { ...item, read: true } : item)),
    );
  }

  protected markAllNotificationsAsRead(): void {
    this.notifications.update((list) =>
      list.map((item) => ({ ...item, read: true })),
    );
  }

  protected clearNotifications(): void {
    this.notifications.set([]);
  }

  protected logout(): void {
    this.closeDropdowns();
    this.authService.logout().subscribe();
  }

  protected async toggleFullscreen(): Promise<void> {
    if (!this.document.fullscreenEnabled) {
      return;
    }

    try {
      if (!this.document.fullscreenElement) {
        await this.document.documentElement.requestFullscreen();
      } else {
        await this.document.exitFullscreen();
      }
    } catch {
      this.syncFullscreenState();
    }
  }

  protected onDocumentClick(event: Event): void {
    if (!this.activeDropdown()) {
      return;
    }

    const target = event.target as HTMLElement | null;
    if (!target?.closest(TOPBAR_CONSTANTS.DROPDOWN_SELECTOR)) {
      this.closeDropdowns();
    }
  }

  protected onF11Keydown(event: Event): void {
    if (!this.document.fullscreenEnabled) {
      return;
    }

    event.preventDefault();

    if (event instanceof KeyboardEvent && event.repeat) {
      return;
    }

    void this.toggleFullscreen();
  }

  protected onFullscreenChange(): void {
    this.syncFullscreenState();
  }

  private syncFullscreenState(): void {
    this.isFullscreen.set(Boolean(this.document.fullscreenElement));
  }
}
