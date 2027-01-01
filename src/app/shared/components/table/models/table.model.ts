export type SortDirection = 'asc' | 'desc';

export interface TableSort {
  field: string;
  direction: SortDirection;
}

export interface TableColumn<T = unknown> {
  key: keyof T & string;
  label: string;
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
}

export interface ActiveFilterItem {
  key: string;
  label: string;
  value: string;
}

export interface TablePageEvent {
  page: number;
  size: number;
}
