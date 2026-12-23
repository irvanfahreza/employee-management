import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Employee, EMPLOYEE_GROUPS, EMPLOYEE_STATUSES } from '../../core/models/employee';
import { EmployeeListState, SortKey } from '../../core/services/employee-list-state';
import { ToastService } from '../../core/services/toast-service';
import { Avatar } from '../../shared/components/avatar/avatar';
import { Icon } from '../../shared/components/icon/icon';
import { RupiahPipe } from '../../shared/pipes/rupiah-pipe';

const MAX_VISIBLE_PAGES = 5;

@Component({
  selector: 'app-employee-list',
  imports: [DatePipe, RouterLink, RupiahPipe, Avatar, Icon],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.scss',
})
export class EmployeeList {
  private readonly toastService = inject(ToastService);
  protected readonly state = inject(EmployeeListState);

  protected readonly statuses = EMPLOYEE_STATUSES;
  protected readonly groups = EMPLOYEE_GROUPS;
  protected readonly pageSizes = [10, 25, 50, 100];
  protected readonly columns: { key: SortKey; label: string }[] = [
    { key: 'username', label: 'Username' },
    { key: 'firstName', label: 'Nama' },
    { key: 'birthDate', label: 'Tanggal Lahir' },
    { key: 'basicSalary', label: 'Gaji Pokok' },
    { key: 'status', label: 'Status' },
    { key: 'group', label: 'Group' },
  ];

  protected readonly firstItem = computed(() =>
    this.state.totalItems() ? (this.state.page() - 1) * this.state.pageSize() + 1 : 0,
  );
  protected readonly lastItem = computed(() =>
    Math.min(this.state.page() * this.state.pageSize(), this.state.totalItems()),
  );

  protected readonly visiblePages = computed(() => {
    const totalPages = this.state.totalPages();
    const length = Math.min(MAX_VISIBLE_PAGES, totalPages);
    const centeredStart = this.state.page() - Math.floor(MAX_VISIBLE_PAGES / 2);
    const start = Math.min(Math.max(centeredStart, 1), totalPages - length + 1);
    return Array.from({ length }, (_, index) => start + index);
  });

  protected sortIcon(key: SortKey): string {
    const sort = this.state.sort();
    if (sort.key !== key) {
      return '↕';
    }
    return sort.direction === 'asc' ? '↑' : '↓';
  }

  protected edit(employee: Employee): void {
    this.toastService.show('warning', `Edit employee ${employee.username}`);
  }

  protected delete(employee: Employee): void {
    this.toastService.show('danger', `Delete employee ${employee.username}`);
  }
}