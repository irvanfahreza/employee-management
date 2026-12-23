import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { EMPLOYEE_GROUPS, EMPLOYEE_STATUSES } from '../../core/models/employee';
import { EmployeeListState } from '../../core/services/employee-list-state';
import { EmployeeService } from '../../core/services/employee-service';

/** Persentase dari total, aman jika total = 0. */
function toPercent(value: number, total: number): number {
  return total ? (value / total) * 100 : 0;
}

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  private readonly employees = inject(EmployeeService).employees;
  private readonly listState = inject(EmployeeListState);
  private readonly router = inject(Router);

  protected readonly totalEmployees = computed(() => this.employees().length);

  protected readonly statusSummaries = computed(() =>
    EMPLOYEE_STATUSES.map((status) => {
      const total = this.employees().filter((employee) => employee.status === status).length;
      return { status, total, percent: toPercent(total, this.totalEmployees()) };
    }),
  );

  protected readonly groupSummaries = computed(() => {
    const summaries = EMPLOYEE_GROUPS.map((group) => ({
      group,
      total: this.employees().filter((employee) => employee.group === group).length,
    }));
    const highestTotal = Math.max(...summaries.map((summary) => summary.total));

    return summaries
      .map((summary) => ({ ...summary, barWidth: toPercent(summary.total, highestTotal) }))
      .sort((a, b) => b.total - a.total);
  });

  /** Membuka Employee List yang sudah terfilter berdasarkan group. */
  protected openGroup(group: string): void {
    this.listState.resetFilter();
    this.listState.updateFilter({ group });
    this.router.navigate(['/employees']);
  }
}
