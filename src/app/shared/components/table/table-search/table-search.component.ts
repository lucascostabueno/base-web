import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-table-search',
  styleUrl: './table-search.component.scss',
  templateUrl: './table-search.component.html',
})
export class TableSearchComponent {
  readonly value = input('');
  readonly placeholder = input('Pesquisar...');
  readonly inputId = input('table-search');

  readonly searchChange = output<string>();

  protected onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchChange.emit(target.value);
  }

  protected clear(): void {
    this.searchChange.emit('');
  }
}
