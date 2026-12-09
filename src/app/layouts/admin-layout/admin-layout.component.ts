import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterOutlet,
} from '@angular/router';
import { filter } from 'rxjs';
import { FooterComponent } from '@layouts/components/footer/footer.component';
import { SidenavComponent } from '@layouts/components/sidenav/sidenav.component';
import { TopbarComponent } from '@layouts/components/topbar/topbar.component';
import { PageTitleData } from '@shared/components/page-title/models/page-title.model';
import { PageTitleComponent } from '@shared/components/page-title/page-title.component';

@Component({
  imports: [
    FooterComponent,
    TopbarComponent,
    SidenavComponent,
    RouterOutlet,
    PageTitleComponent,
  ],
  selector: 'app-admin-layout',
  styleUrl: './admin-layout.component.scss',
  templateUrl: './admin-layout.component.html',
})
export class AdminLayoutComponent {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  protected readonly pageTitle = signal<PageTitleData | null>(null);

  constructor() {
    this.updatePageTitle();

    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.updatePageTitle());
  }

  private updatePageTitle(): void {
    let route: ActivatedRoute | null = this.activatedRoute;

    while (route?.firstChild) {
      route = route.firstChild;
    }

    const data = (route?.snapshot?.data ?? {}) as Partial<PageTitleData>;

    if (data.title) {
      this.pageTitle.set({
        title: data.title,
        breadcrumbs: data.breadcrumbs ?? [],
      });
    } else {
      this.pageTitle.set(null);
    }
  }
}
