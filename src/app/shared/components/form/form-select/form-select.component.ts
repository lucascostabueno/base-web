import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  input,
  model,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { FormSelectOption } from '@shared/components/form/form-select/models/form-select.model';

let nextSelectId = 0;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  providers: [
    {
      multi: true,
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FormSelectComponent),
    },
  ],
  selector: 'app-form-select',
  styleUrl: './form-select.component.scss',
  templateUrl: './form-select.component.html',
})
export class FormSelectComponent implements ControlValueAccessor {
  readonly label = input<string>('');
  readonly name = input<string>('');
  readonly options = input.required<readonly FormSelectOption[]>();
  readonly selectId = input<string>(`form-select-${++nextSelectId}`);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly value = model<string>('');

  private readonly cvaDisabled = signal(false);
  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly isDisabled = computed(
    () => this.disabled() || this.cvaDisabled(),
  );

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }

  protected handleChange(event: Event): void {
    const nextValue = (event.target as HTMLSelectElement).value;
    this.value.set(nextValue);
    this.onChange(nextValue);
  }

  protected handleBlur(): void {
    this.onTouched();
  }
}
