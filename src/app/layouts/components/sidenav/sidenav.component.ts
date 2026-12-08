import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { SIDENAV_SECTIONS } from './constants/sidenav.constants';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-sidenav',
  styleUrl: './sidenav.component.scss',
  templateUrl: './sidenav.component.html',
})
export class SidenavComponent {
  private readonly router = inject(Router);

  protected readonly sections = SIDENAV_SECTIONS;
  protected readonly openMenu = signal<string | null>(
    this.resolveInitialMenu(),
  );

  protected toggleMenu(event: Event, menuKey: string): void {
    event.preventDefault();
    this.openMenu.update((current) => (current === menuKey ? null : menuKey));
  }

  protected isOpen(menuKey: string): boolean {
    return this.openMenu() === menuKey;
  }

  private resolveInitialMenu(): string | null {
    const url = this.router.url;

    for (const section of this.sections) {
      for (const item of section.items) {
        if (item.children?.some((child) => url.startsWith(child.route))) {
          return item.key;
        }
      }
    }

    return null;
  }
}
