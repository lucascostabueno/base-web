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

export type FormInputType =
  | 'text'
  | 'email'
  | 'password'
  | 'date'
  | 'month'
  | 'time'
  | 'number'
  | 'color';

let nextInputId = 0;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  providers: [
    {
      multi: true,
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FormInputComponent),
    },
  ],
  selector: 'app-form-input',
  styleUrl: './form-input.component.scss',
  templateUrl: './form-input.component.html',
})
export class FormInputComponent implements ControlValueAccessor {
  readonly label = input<string>('');
  readonly type = input<FormInputType>('text');
  readonly name = input<string>('');
  readonly placeholder = input<string>('');
  readonly inputId = input<string>(`form-input-${++nextInputId}`);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly value = model<string>('');

  private readonly cvaDisabled = signal(false);
  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly isDisabled = computed(
    () => this.disabled() || this.cvaDisabled(),
  );

  protected readonly inputClass = computed(() =>
    this.type() === 'color' ? 'form-input h-10' : 'form-input',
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

  protected handleInput(event: Event): void {
    const nextValue = (event.target as HTMLInputElement).value;
    this.value.set(nextValue);
    this.onChange(nextValue);
  }

  protected handleBlur(): void {
    this.onTouched();
  }
}
