import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  computed,
  contentChild,
  input,
  output,
} from '@angular/core';
import {
  SortDirection,
  TableColumn,
  TableSort,
} from '@shared/components/table/models/table.model';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  selector: 'app-data-table',
  styleUrl: './data-table.component.scss',
  templateUrl: './data-table.component.html',
})
export class DataTableComponent<T extends { id: string | number }> {
  readonly columns = input.required<TableColumn<T>[]>();
  readonly data = input<T[]>([]);
  readonly selectable = input(true);
  readonly selectedIds = input<(string | number)[]>([]);
  readonly sort = input<TableSort | null>(null);
  readonly actionsHeader = input('Ações');
  readonly emptyMessage = input('Nenhum registro encontrado.');

  readonly actionsTemplate =
    contentChild<TemplateRef<{ $implicit: T }>>('actions');

  readonly sortChange = output<TableSort>();
  readonly selectionChange = output<(string | number)[]>();

  protected readonly hasActions = computed(() => Boolean(this.actionsTemplate()));

  protected readonly totalColumns = computed(
    () =>
      this.columns().length +
      (this.selectable() ? 1 : 0) +
      (this.hasActions() ? 1 : 0),
  );

  protected readonly isAllSelected = computed(() => {
    const rows = this.data();
    if (rows.length === 0) {
      return false;
    }

    const selected = this.selectedIds();
    return rows.every((row) => selected.includes(row.id));
  });

  protected isRowSelected(id: string | number): boolean {
    return this.selectedIds().includes(id);
  }

  protected toggleAll(): void {
    const rows = this.data();
    if (this.isAllSelected()) {
      this.selectionChange.emit([]);
      return;
    }

    this.selectionChange.emit(rows.map((row) => row.id));
  }

  protected toggleRow(id: string | number): void {
    const selected = this.selectedIds();
    const updated = selected.includes(id)
      ? selected.filter((item) => item !== id)
      : [...selected, id];

    this.selectionChange.emit(updated);
  }

  protected onSort(column: TableColumn<T>): void {
    if (!column.sortable) {
      return;
    }

    const currentSort = this.sort();
    const nextDirection: SortDirection =
      currentSort?.field === column.key && currentSort.direction === 'asc'
        ? 'desc'
        : 'asc';

    this.sortChange.emit({
      field: column.key,
      direction: nextDirection,
    });
  }

  protected isSortedBy(field: string, direction: SortDirection): boolean {
    const currentSort = this.sort();
    return (
      currentSort?.field === field && currentSort.direction === direction
    );
  }

  protected getCellValue(row: T, key: keyof T & string): unknown {
    return row[key];
  }

  protected getAlignmentClass(align?: 'left' | 'center' | 'right'): string {
    if (align === 'center') {
      return 'text-center';
    }
    if (align === 'right') {
      return 'text-end';
    }
    return 'text-left';
  }
}
