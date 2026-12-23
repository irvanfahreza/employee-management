import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { EMPLOYEE_GROUPS, EMPLOYEE_STATUSES, EmployeeStatus } from '../../core/models/employee';
import { EmployeeListState } from '../../core/services/employee-list-state';
import { EmployeeService } from '../../core/services/employee-service';
import { Icon, IconName } from '../../shared/components/icon/icon';

const STATUS_ICONS: Record<EmployeeStatus, IconName> = {
  Active: 'check',
  Probation: 'clock',
  Inactive: 'inactive',
};

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, Icon],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  private readonly employees = inject(EmployeeService).employees;
  private readonly listState = inject(EmployeeListState);
  private readonly router = inject(Router);

  protected readonly totalEmployees = computed(() => this.employees().length);

  protected readonly statusSummaries = computed(() =>
    EMPLOYEE_STATUSES.map((status) => ({
      status,
      icon: STATUS_ICONS[status],
      total: this.employees().filter((employee) => employee.status === status).length,
    })),
  );

  protected readonly groupSummaries = computed(() => {
    const summaries = EMPLOYEE_GROUPS.map((group) => ({
      group,
      total: this.employees().filter((employee) => employee.group === group).length,
    }));
    const highestTotal = Math.max(1, ...summaries.map((summary) => summary.total));

    return summaries
      .map((summary) => ({ ...summary, barWidth: (summary.total / highestTotal) * 100 }))
      .sort((a, b) => b.total - a.total);
  });

  protected openGroup(group: string): void {
    this.listState.resetFilter();
    this.listState.updateFilter({ group });
    this.router.navigate(['/employees']);
  }
}