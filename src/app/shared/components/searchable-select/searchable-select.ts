import { Component, computed, ElementRef, forwardRef, inject, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-searchable-select',
  templateUrl: './searchable-select.html',
  styleUrl: './searchable-select.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SearchableSelect),
      multi: true,
    },
  ],
  host: {
    '(document:click)': 'closeOnOutsideClick($event)',
    '(keydown.escape)': 'close()',
  },
})
export class SearchableSelect implements ControlValueAccessor {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly options = input.required<readonly string[]>();
  readonly fieldId = input.required<string>();
  readonly placeholder = input('Pilih data');

  protected readonly value = signal('');
  protected readonly keyword = signal('');
  protected readonly isOpen = signal(false);
  protected readonly isDisabled = signal(false);

  protected readonly filteredOptions = computed(() => {
    const keyword = this.keyword().trim().toLowerCase();
    return this.options().filter((option) => option.toLowerCase().includes(keyword));
  });

  private onChange: (value: string) => void = () => {};
  protected onTouched: () => void = () => {};

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(callback: (value: string) => void): void {
    this.onChange = callback;
  }

  registerOnTouched(callback: () => void): void {
    this.onTouched = callback;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }

  protected toggle(): void {
    if (this.isOpen()) {
      this.close();
      return;
    }
    this.keyword.set('');
    this.isOpen.set(true);
  }

  protected select(option: string): void {
    this.value.set(option);
    this.onChange(option);
    this.close();
  }

  protected close(): void {
    if (this.isOpen()) {
      this.isOpen.set(false);
      this.onTouched();
    }
  }

  protected closeOnOutsideClick(event: Event): void {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }
}