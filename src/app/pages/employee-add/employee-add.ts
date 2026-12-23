import { Component, inject } from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EMPLOYEE_GROUPS, EMPLOYEE_STATUSES, EmployeeStatus } from '../../core/models/employee';
import { EmployeeService } from '../../core/services/employee-service';
import { ToastService } from '../../core/services/toast-service';
import { FormField } from '../../shared/components/form-field/form-field';
import { SearchableSelect } from '../../shared/components/searchable-select/searchable-select';
import { notBlank, notInFuture } from '../../shared/validators/employee-validators';

const USERNAME_PATTERN = /^[a-zA-Z0-9_]+$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SALARY_PATTERN = /^\d+(\.\d{1,2})?$/;

/** Mengubah Date ke format input datetime-local (yyyy-MM-ddTHH:mm) waktu lokal. */
function toDateTimeInputValue(date: Date): string {
  const localTime = date.getTime() - date.getTimezoneOffset() * 60_000;
  return new Date(localTime).toISOString().slice(0, 16);
}

@Component({
  selector: 'app-employee-add',
  imports: [ReactiveFormsModule, RouterLink, FormField, SearchableSelect],
  templateUrl: './employee-add.html',
  styleUrl: './employee-add.scss',
})
export class EmployeeAdd {
  private readonly employeeService = inject(EmployeeService);
  private readonly toastService = inject(ToastService);
  private readonly router = inject(Router);
  private readonly formBuilder = inject(NonNullableFormBuilder);

  private readonly uniqueUsername: ValidatorFn = (control) =>
    this.employeeService.findByUsername(control.value) ? { usernameTaken: true } : null;

  protected readonly statuses = EMPLOYEE_STATUSES;
  protected readonly groups = EMPLOYEE_GROUPS;
  protected readonly maxBirthDate = toDateTimeInputValue(new Date());

  protected readonly form = this.formBuilder.group({
    username: [
      '',
      [Validators.required, Validators.pattern(USERNAME_PATTERN), this.uniqueUsername],
    ],
    firstName: ['', notBlank],
    lastName: ['', notBlank],
    email: ['', [Validators.required, Validators.pattern(EMAIL_PATTERN)]],
    birthDate: ['', [Validators.required, notInFuture]],
    basicSalary: ['', [Validators.required, Validators.pattern(SALARY_PATTERN)]],
    status: ['', Validators.required],
    group: ['', Validators.required],
    description: ['', Validators.required],
  });

  private readonly patternMessages: Partial<Record<keyof typeof this.form.controls, string>> = {
    username: 'Hanya boleh huruf, angka, dan underscore.',
    email: 'Format email tidak valid.',
    basicSalary: 'Harus berupa angka, contoh: 5000000 atau 5000000.50.',
  };

  protected errorMessage(field: keyof typeof this.form.controls): string {
    const control = this.form.controls[field];

    if (!control.touched || control.valid) {
      return '';
    }
    if (control.hasError('required')) {
      return 'Field ini wajib diisi.';
    }
    if (control.hasError('usernameTaken')) {
      return 'Username sudah digunakan.';
    }
    if (control.hasError('futureDate')) {
      return 'Tanggal lahir tidak boleh melebihi hari ini.';
    }
    return this.patternMessages[field] ?? 'Data tidak valid.';
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.employeeService.add({
      ...value,
      firstName: value.firstName.trim(),
      lastName: value.lastName.trim(),
      birthDate: new Date(value.birthDate),
      basicSalary: Number(value.basicSalary),
      status: value.status as EmployeeStatus,
      description: new Date(value.description),
    });

    this.toastService.show('success', `Employee ${value.username} berhasil disimpan`);
    this.router.navigate(['/employees']);
  }
}