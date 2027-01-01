import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import { TablePageEvent } from '@shared/components/table/models/table.model';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-table-pagination',
  styleUrl: './table-pagination.component.scss',
  templateUrl: './table-pagination.component.html',
})
export class TablePaginationComponent {
  readonly page = input(0);
  readonly size = input(10);
  readonly totalElements = input(0);
  readonly totalPages = input(0);
  readonly pageSizeOptions = input<number[]>([5, 10, 25, 50]);

  readonly pageChange = output<TablePageEvent>();

  protected readonly startItem = computed(() => {
    if (this.totalElements() === 0) return 0;
    return this.page() * this.size() + 1;
  });

  protected readonly endItem = computed(() =>
    Math.min((this.page() + 1) * this.size(), this.totalElements()),
  );

  protected readonly pages = computed(() =>
    Array.from({ length: this.totalPages() }, (_, index) => index),
  );

  protected readonly hasPrevious = computed(() => this.page() > 0);

  protected readonly hasNext = computed(
    () => this.page() + 1 < this.totalPages(),
  );

  protected goToPage(targetPage: number): void {
    if (
      targetPage < 0 ||
      targetPage >= this.totalPages() ||
      targetPage === this.page()
    ) {
      return;
    }

    this.pageChange.emit({
      page: targetPage,
      size: this.size(),
    });
  }

  protected onSizeChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const newSize = Number(target.value);

    this.pageChange.emit({
      page: 0,
      size: newSize,
    });
  }
}
