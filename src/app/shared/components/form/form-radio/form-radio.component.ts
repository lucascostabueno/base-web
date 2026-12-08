import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  input,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

let nextRadioId = 0;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  providers: [
    {
      multi: true,
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FormRadioComponent),
    },
  ],
  selector: 'app-form-radio',
  styleUrl: './form-radio.component.scss',
  templateUrl: './form-radio.component.html',
})
export class FormRadioComponent implements ControlValueAccessor {
  readonly label = input.required<string>();
  readonly name = input<string>('');
  readonly optionValue = input<string>('');
  readonly inputId = input<string>(`form-radio-${++nextRadioId}`);
  readonly colorClass = input<string>('text-primary');
  readonly checked = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  private readonly cvaValue = signal<string | null>(null);
  private readonly cvaDisabled = signal(false);
  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  protected readonly isDisabled = computed(
    () => this.disabled() || this.cvaDisabled(),
  );

  protected readonly isChecked = computed(() =>
    this.cvaValue() !== null
      ? this.cvaValue() === this.optionValue()
      : this.checked(),
  );

  protected readonly radioClass = computed(
    () => `form-radio ${this.colorClass()}`,
  );

  writeValue(value: string | null): void {
    this.cvaValue.set(value);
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

  protected handleSelect(): void {
    const val = this.optionValue();
    this.cvaValue.set(val);
    this.onChange(val);
  }

  protected handleBlur(): void {
    this.onTouched();
  }
}
