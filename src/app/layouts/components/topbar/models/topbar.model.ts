export type TopbarDropdown = 'notifications' | 'user' | null;

export type TopbarNotificationGroup = 'Hoje' | 'Ontem';

export interface TopbarNotification {
  id: number;
  title: string;
  message: string;
  timeLabel?: string;
  group: TopbarNotificationGroup;
  read: boolean;
  icon?: string;
  iconBgClass?: string;
  avatarUrl?: string;
}

export interface TopbarUser {
  name: string;
  role: string;
  avatarUrl: string;
}
