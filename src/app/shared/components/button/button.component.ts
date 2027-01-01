import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import {
  ButtonType,
  ButtonVariant,
} from '@shared/components/button/models/button.model';
import { isNotBlank } from '@core/utils/string.util';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:bg-primary/90',
  outline:
    'border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700',
  ghost:
    'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700',
  danger: 'bg-danger text-white hover:bg-danger/90',
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-button',
  styleUrl: './button.component.scss',
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  readonly label = input('');
  readonly variant = input<ButtonVariant>('primary');
  readonly type = input<ButtonType>('button');
  readonly icon = input<string | null>(null);
  readonly trailingIcon = input<string | null>(null);
  readonly badge = input<number | string | null>(null);
  readonly disabled = input(false);

  readonly clicked = output<MouseEvent>();

  protected readonly buttonClasses = computed(
    () =>
      `btn inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[this.variant()]}`,
  );

  protected readonly hasBadge = computed(() => {
    const value = this.badge();
    return isNotBlank(value) && value !== 0;
  });

  protected onClick(event: MouseEvent): void {
    if (!this.disabled()) {
      this.clicked.emit(event);
    }
  }
}
