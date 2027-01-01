import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { Page } from '@core/models/page.model';
import { isNotBlank } from '@core/utils/string.util';
import {
  EMPLOYEE_CONSTANTS,
  MOCK_EMPLOYEES,
} from '@modules/registration/employee/constants/employee.constants';
import { EmployeeFilterComponent } from '@modules/registration/employee/employee-filter/employee-filter.component';
import { EmployeeFilter } from '@modules/registration/employee/models/employee.filter';
import { EmployeeListResponse } from '@modules/registration/employee/models/employee-list.response';
import { ButtonComponent } from '@shared/components/button/button.component';
import { DropdownButtonComponent } from '@shared/components/dropdown-button/dropdown-button.component';
import { DropdownButtonItem } from '@shared/components/dropdown-button/models/dropdown-button.model';
import { DataTableComponent } from '@shared/components/table/data-table/data-table.component';
import {
  ActiveFilterItem,
  TablePageEvent,
  TableSort,
} from '@shared/components/table/models/table.model';
import { TableActiveFiltersComponent } from '@shared/components/table/table-active-filters/table-active-filters.component';
import { TablePaginationComponent } from '@shared/components/table/table-pagination/table-pagination.component';
import { TableSearchComponent } from '@shared/components/table/table-search/table-search.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ButtonComponent,
    DropdownButtonComponent,
    TableActiveFiltersComponent,
    EmployeeFilterComponent,
    TableSearchComponent,
    DataTableComponent,
    TablePaginationComponent,
  ],
  selector: 'app-employee-list',
  styleUrl: './employee-list.component.scss',
  templateUrl: './employee-list.component.html',
})
export class EmployeeListComponent {
  private readonly router = inject(Router);

  protected readonly columns = [...EMPLOYEE_CONSTANTS.COLUMNS];
  protected readonly exportItems = [...EMPLOYEE_CONSTANTS.EXPORT_ITEMS];

  protected readonly showFilters = signal(false);
  protected readonly filter = signal<EmployeeFilter>({});
  protected readonly sort = signal<TableSort | null>(null);
  protected readonly selectedIds = signal<(string | number)[]>([]);
  protected readonly pageData = signal<Page<EmployeeListResponse>>({
    content: [],
    totalElements: 0,
    totalPages: 0,
    size: EMPLOYEE_CONSTANTS.DEFAULT_PAGE_SIZE,
    number: 0,
  });

  protected readonly activeFilters = computed<ActiveFilterItem[]>(() => {
    const current = this.filter();
    const items: ActiveFilterItem[] = [];

    if (current.status) {
      items.push({
        key: 'status',
        label: EMPLOYEE_CONSTANTS.FILTER_LABELS.status,
        value: EMPLOYEE_CONSTANTS.STATUS_LABELS[current.status],
      });
    }
    if (isNotBlank(current.role)) {
      items.push({
        key: 'role',
        label: EMPLOYEE_CONSTANTS.FILTER_LABELS.role,
        value: current.role!,
      });
    }
    if (isNotBlank(current.admissionDateStart)) {
      items.push({
        key: 'admissionDateStart',
        label: EMPLOYEE_CONSTANTS.FILTER_LABELS.admissionDateStart,
        value: current.admissionDateStart!,
      });
    }
    if (isNotBlank(current.admissionDateEnd)) {
      items.push({
        key: 'admissionDateEnd',
        label: EMPLOYEE_CONSTANTS.FILTER_LABELS.admissionDateEnd,
        value: current.admissionDateEnd!,
      });
    }

    return items;
  });

  constructor() {
    this.loadEmployees(0, EMPLOYEE_CONSTANTS.DEFAULT_PAGE_SIZE);
  }

  protected toggleFilters(): void {
    this.showFilters.update((open) => !open);
  }

  protected onSearchChange(search: string): void {
    this.filter.update((current) => ({ ...current, search }));
    this.loadEmployees(0, this.pageData().size);
  }

  protected onApplyFilter(advancedFilter: EmployeeFilter): void {
    this.filter.update((current) => ({
      ...advancedFilter,
      search: current.search,
    }));
    this.loadEmployees(0, this.pageData().size);
  }

  protected onClearFilter(): void {
    this.filter.update((current) => ({ search: current.search }));
    this.loadEmployees(0, this.pageData().size);
  }

  protected onRemoveFilter(key: string): void {
    this.filter.update((current) => ({ ...current, [key]: '' }));
    this.loadEmployees(0, this.pageData().size);
  }

  protected onSortChange(sort: TableSort): void {
    this.sort.set(sort);
    this.loadEmployees(0, this.pageData().size);
  }

  protected onPageChange(event: TablePageEvent): void {
    this.loadEmployees(event.page, event.size);
  }

  protected onSelectionChange(ids: (string | number)[]): void {
    this.selectedIds.set(ids);
  }

  protected onExport(item: DropdownButtonItem): void {
    console.info('Exportar colaboradores:', item.id);
  }

  protected onCreate(): void {
    void this.router.navigate(['/cadastros/colaboradores/novo']);
  }

  protected onDelete(employee: EmployeeListResponse): void {
    console.info('Excluir colaborador:', employee.id);
  }

  private loadEmployees(page: number, size: number): void {
    const filtered = this.applyMockFilters([...MOCK_EMPLOYEES]);
    const sorted = this.applyMockSort(filtered);
    const totalElements = sorted.length;
    const totalPages = Math.ceil(totalElements / size);
    const start = page * size;
    const content = sorted.slice(start, start + size);

    this.pageData.set({
      content,
      totalElements,
      totalPages,
      size,
      number: page,
    });
    this.selectedIds.set([]);
  }

  private applyMockFilters(
    items: EmployeeListResponse[],
  ): EmployeeListResponse[] {
    const current = this.filter();
    const search = current.search?.trim().toLowerCase() ?? '';
    const role = current.role?.trim().toLowerCase() ?? '';

    return items.filter((item) => {
      const matchesSearch =
        !search ||
        item.name.toLowerCase().includes(search) ||
        item.role.toLowerCase().includes(search) ||
        item.address.toLowerCase().includes(search);
      const matchesStatus = !current.status || item.status === current.status;
      const matchesRole = !role || item.role.toLowerCase().includes(role);
      const matchesStart =
        !current.admissionDateStart ||
        item.admissionDate >= current.admissionDateStart;
      const matchesEnd =
        !current.admissionDateEnd ||
        item.admissionDate <= current.admissionDateEnd;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesRole &&
        matchesStart &&
        matchesEnd
      );
    });
  }

  private applyMockSort(items: EmployeeListResponse[]): EmployeeListResponse[] {
    const currentSort = this.sort();
    if (!currentSort) {
      return items;
    }

    const key = currentSort.field as keyof EmployeeListResponse;
    const factor = currentSort.direction === 'asc' ? 1 : -1;

    return [...items].sort(
      (a, b) => String(a[key]).localeCompare(String(b[key])) * factor,
    );
  }
}
