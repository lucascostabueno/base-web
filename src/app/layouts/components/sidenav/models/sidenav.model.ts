export interface SidenavSubItem {
  readonly label: string;
  readonly route: string;
  readonly permission?: string;
}

export interface SidenavItem {
  readonly key: string;
  readonly label: string;
  readonly icon: string;
  readonly route?: string;
  readonly children?: readonly SidenavSubItem[];
  readonly permission?: string;
}

export interface SidenavSection {
  readonly title: string;
  readonly items: readonly SidenavItem[];
}
