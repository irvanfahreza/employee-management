import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../core/services/employee-service';
import { RupiahPipe } from '../../shared/pipes/rupiah-pipe';
import { Avatar } from '../../shared/components/avatar/avatar';

@Component({
  selector: 'app-employee-detail',
  imports: [DatePipe, RouterLink, RupiahPipe, Avatar],
  templateUrl: './employee-detail.html',
  styleUrl: './employee-detail.scss',
})
export class EmployeeDetail {
  private readonly employeeService = inject(EmployeeService);

  readonly username = input.required<string>();

  protected readonly employee = computed(() =>
    this.employeeService.findByUsername(this.username()),
  );
}