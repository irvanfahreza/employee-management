import { Pipe, PipeTransform } from '@angular/core';

const rupiahFormatter = new Intl.NumberFormat('id-ID', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

@Pipe({ name: 'rupiah' })
export class RupiahPipe implements PipeTransform {
  transform(value: number): string {
    return `Rp. ${rupiahFormatter.format(value)}`;
  }
}