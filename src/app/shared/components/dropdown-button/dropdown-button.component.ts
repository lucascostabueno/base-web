import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { ButtonComponent } from '@shared/components/button/button.component';
import { ButtonVariant } from '@shared/components/button/models/button.model';
import { DropdownButtonItem } from '@shared/components/dropdown-button/models/dropdown-button.model';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'close()',
  },
  imports: [ButtonComponent],
  selector: 'app-dropdown-button',
  styleUrl: './dropdown-button.component.scss',
  templateUrl: './dropdown-button.component.html',
})
export class DropdownButtonComponent {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  readonly label = input.required<string>();
  readonly items = input.required<DropdownButtonItem[]>();
  readonly variant = input<ButtonVariant>('outline');
  readonly icon = input<string | null>(null);
  readonly badge = input<number | string | null>(null);
  readonly align = input<'left' | 'right'>('right');
  readonly disabled = input(false);

  readonly itemSelected = output<DropdownButtonItem>();

  protected readonly isOpen = signal(false);

  protected toggle(): void {
    if (!this.disabled()) {
      this.isOpen.update((open) => !open);
    }
  }

  protected close(): void {
    this.isOpen.set(false);
  }

  protected selectItem(item: DropdownButtonItem): void {
    if (item.disabled) {
      return;
    }

    this.close();
    this.itemSelected.emit(item);
  }

  protected onDocumentClick(event: Event): void {
    if (!this.isOpen()) {
      return;
    }

    const target = event.target as Node | null;
    if (target && !this.elementRef.nativeElement.contains(target)) {
      this.close();
    }
  }
}
