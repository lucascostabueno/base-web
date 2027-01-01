import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { ActiveFilterItem } from '@shared/components/table/models/table.model';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-table-active-filters',
  styleUrl: './table-active-filters.component.scss',
  templateUrl: './table-active-filters.component.html',
})
export class TableActiveFiltersComponent {
  readonly filters = input<ActiveFilterItem[]>([]);
  readonly label = input('Filtros ativos:');

  readonly remove = output<string>();

  protected onRemove(key: string): void {
    this.remove.emit(key);
  }
}
