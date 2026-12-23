import { computed, inject, Injectable, signal } from '@angular/core';
import { Employee } from '../models/employee';
import { EmployeeService } from './employee-service';

export type SortKey = keyof Employee;

export interface EmployeeFilter {
  keyword: string;
  status: string;
  group: string;
}

interface SortState {
  key: SortKey;
  direction: 'asc' | 'desc';
}

const EMPTY_FILTER: EmployeeFilter = { keyword: '', status: '', group: '' };
const DEFAULT_PAGE_SIZE = 10;

function matchesFilter(employee: Employee, filter: EmployeeFilter): boolean {
  const keyword = filter.keyword.trim().toLowerCase();
  const searchableText =
    `${employee.username} ${employee.firstName} ${employee.lastName} ${employee.email}`.toLowerCase();

  return (
    searchableText.includes(keyword) &&
    (!filter.status || employee.status === filter.status) &&
    (!filter.group || employee.group === filter.group)
  );
}

function compareBy(key: SortKey, a: Employee, b: Employee): number {
  const left = a[key];
  const right = b[key];

  if (typeof left === 'string' && typeof right === 'string') {
    return left.localeCompare(right);
  }
  return Number(left) - Number(right);
}

/** Menyimpan kondisi tabel di luar component agar tetap ada saat pindah halaman. */
@Injectable({ providedIn: 'root' })
export class EmployeeListState {
  private readonly employeeService = inject(EmployeeService);

  readonly filter = signal<EmployeeFilter>(EMPTY_FILTER);
  readonly sort = signal<SortState>({ key: 'username', direction: 'asc' });
  readonly page = signal(1);
  readonly pageSize = signal(DEFAULT_PAGE_SIZE);

  private readonly filteredEmployees = computed(() =>
    this.employeeService.employees().filter((item) => matchesFilter(item, this.filter())),
  );

  private readonly sortedEmployees = computed(() => {
    const { key, direction } = this.sort();
    const multiplier = direction === 'asc' ? 1 : -1;
    return [...this.filteredEmployees()].sort((a, b) => compareBy(key, a, b) * multiplier);
  });

  readonly totalItems = computed(() => this.filteredEmployees().length);
  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.totalItems() / this.pageSize())),
  );

  readonly pagedEmployees = computed(() => {
    const start = (this.page() - 1) * this.pageSize();
    return this.sortedEmployees().slice(start, start + this.pageSize());
  });

  updateFilter(changes: Partial<EmployeeFilter>): void {
    this.filter.update((current) => ({ ...current, ...changes }));
    this.page.set(1);
  }

  resetFilter(): void {
    this.updateFilter(EMPTY_FILTER);
  }

  toggleSort(key: SortKey): void {
    this.sort.update((current) => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc',
    }));
  }

  goToPage(page: number): void {
    this.page.set(Math.min(Math.max(page, 1), this.totalPages()));
  }

  changePageSize(pageSize: number): void {
    this.pageSize.set(pageSize);
    this.page.set(1);
  }
}