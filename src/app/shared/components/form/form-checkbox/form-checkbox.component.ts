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

let nextCheckboxId = 0;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  providers: [
    {
      multi: true,
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FormCheckboxComponent),
    },
  ],
  selector: 'app-form-checkbox',
  styleUrl: './form-checkbox.component.scss',
  templateUrl: './form-checkbox.component.html',
})
export class FormCheckboxComponent implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly inputId = input<string>(`form-checkbox-${++nextCheckboxId}`);
  readonly colorClass = input<string>('text-primary');
  readonly shapeClass = input<'rounded' | 'rounded-full'>('rounded');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly checked = model<boolean>(false);

  private readonly cvaDisabled = signal(false);
  private onChange: (value: boolean) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly isDisabled = computed(
    () => this.disabled() || this.cvaDisabled(),
  );

  protected readonly checkboxClass = computed(
    () => `form-checkbox ${this.shapeClass()} ${this.colorClass()}`,
  );

  writeValue(value: boolean | null): void {
    this.checked.set(Boolean(value));
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.cvaDisabled.set(isDisabled);
  }

  protected handleChange(event: Event): void {
    const nextValue = (event.target as HTMLInputElement).checked;
    this.checked.set(nextValue);
    this.onChange(nextValue);
  }

  protected handleBlur(): void {
    this.onTouched();
  }
}
