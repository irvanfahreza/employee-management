import { Injectable, signal } from '@angular/core';
import { createDummyEmployees } from '../data/employee-seed';
import { Employee } from '../models/employee';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly employeeList = signal<Employee[]>(createDummyEmployees());

  readonly employees = this.employeeList.asReadonly();

  findByUsername(username: string): Employee | undefined {
    const target = username.toLowerCase();
    return this.employees().find((employee) => employee.username.toLowerCase() === target);
  }

  add(employee: Employee): void {
    this.employeeList.update((employees) => [employee, ...employees]);
  }
}