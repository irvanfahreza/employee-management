import { Component, computed, input } from '@angular/core';

const MAX_INITIALS = 2;

/** Lingkaran berisi inisial nama. Contoh: "Andi Pratama" menjadi "AP". */
@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.html',
  styleUrl: './avatar.scss',
  host: { 'aria-hidden': 'true' },
})
export class Avatar {
  readonly name = input.required<string>();

  protected readonly initials = computed(() =>
    this.name()
      .trim()
      .split(/\s+/)
      .slice(0, MAX_INITIALS)
      .map((word) => word.charAt(0).toUpperCase())
      .join(''),
  );
}