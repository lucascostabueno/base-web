import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import { TOPBAR_CONSTANTS } from '@layouts/components/topbar/constants/topbar.constants';
import { TopbarNotification } from '@layouts/components/topbar/models/topbar.model';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-topbar-notifications',
  templateUrl: './topbar-notifications.component.html',
})
export class TopbarNotificationsComponent {
  public readonly notifications = input.required<TopbarNotification[]>();
  public readonly isOpen = input.required<boolean>();

  public readonly toggle = output<void>();
  public readonly markAsRead = output<number>();
  public readonly markAllAsRead = output<void>();
  public readonly clearAll = output<void>();

  protected readonly unreadCount = computed(
    () => this.notifications().filter((item) => !item.read).length,
  );

  protected readonly notificationGroups = computed(() => {
    const groups = [
      TOPBAR_CONSTANTS.NOTIFICATION_GROUPS.TODAY,
      TOPBAR_CONSTANTS.NOTIFICATION_GROUPS.YESTERDAY,
    ];

    return groups
      .map((label) => ({
        label,
        items: this.notifications().filter((item) => item.group === label),
      }))
      .filter((group) => group.items.length > 0);
  });
}
