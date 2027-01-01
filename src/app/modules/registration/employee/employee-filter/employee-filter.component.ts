import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EMPLOYEE_CONSTANTS } from '@modules/registration/employee/constants/employee.constants';
import { EmployeeFilter } from '@modules/registration/employee/models/employee.filter';
import { EmployeeStatus } from '@modules/registration/employee/models/employee-list.response';
import { ButtonComponent } from '@shared/components/button/button.component';
import { FormInputComponent } from '@shared/components/form/form-input/form-input.component';
import { FormSelectComponent } from '@shared/components/form/form-select/form-select.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    ButtonComponent,
    FormInputComponent,
    FormSelectComponent,
  ],
  selector: 'app-employee-filter',
  styleUrl: './employee-filter.component.scss',
  templateUrl: './employee-filter.component.html',
})
export class EmployeeFilterComponent {
  private readonly fb = inject(FormBuilder);

  readonly filter = input<EmployeeFilter>({});

  readonly applyFilter = output<EmployeeFilter>();
  readonly clearFilter = output<void>();

  protected readonly statusOptions = EMPLOYEE_CONSTANTS.STATUS_OPTIONS;

  protected readonly form = this.fb.nonNullable.group({
    status: ['' as EmployeeStatus | ''],
    role: [''],
    admissionDateStart: [''],
    admissionDateEnd: [''],
  });

  constructor() {
    effect(() => {
      const current = this.filter();
      this.form.patchValue(
        {
          status: current.status ?? '',
          role: current.role ?? '',
          admissionDateStart: current.admissionDateStart ?? '',
          admissionDateEnd: current.admissionDateEnd ?? '',
        },
        { emitEvent: false },
      );
    });
  }

  protected onApply(): void {
    const raw = this.form.getRawValue();
    this.applyFilter.emit({
      status: raw.status,
      role: raw.role.trim(),
      admissionDateStart: raw.admissionDateStart,
      admissionDateEnd: raw.admissionDateEnd,
    });
  }

  protected onClear(): void {
    this.form.reset({
      status: '',
      role: '',
      admissionDateStart: '',
      admissionDateEnd: '',
    });
    this.clearFilter.emit();
  }
}
