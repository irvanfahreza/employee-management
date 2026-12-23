import { AbstractControl, ValidationErrors } from '@angular/forms';

/** Seperti Validators.required, tetapi spasi saja juga dianggap kosong. */
export function notBlank(control: AbstractControl<string>): ValidationErrors | null {
  return control.value.trim() ? null : { required: true };
}

export function notInFuture(control: AbstractControl<string>): ValidationErrors | null {
  return control.value && new Date(control.value) > new Date() ? { futureDate: true } : null;
}