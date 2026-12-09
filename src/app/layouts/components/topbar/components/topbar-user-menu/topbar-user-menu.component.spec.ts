import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TopbarUser } from '@layouts/components/topbar/models/topbar.model';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  selector: 'app-topbar-user-menu',
  templateUrl: './topbar-user-menu.component.html',
})
export class TopbarUserMenuComponent {
  public readonly user = input.required<TopbarUser>();
  public readonly isOpen = input.required<boolean>();

  public readonly toggle = output<void>();
  public readonly closeMenu = output<void>();
  public readonly logout = output<void>();
}
