import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  host: {
    '(window:resize)': 'onResize()'
  }
})
export class App {
  protected readonly title = signal('base-web');
  private readonly themeService = inject(ThemeService);

  protected onResize(): void {
    this.themeService.applyConfig();
  }
}
