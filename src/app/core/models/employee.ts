export const EMPLOYEE_STATUSES = ['Active', 'Probation', 'Inactive'] as const;
export type EmployeeStatus = (typeof EMPLOYEE_STATUSES)[number];

export const EMPLOYEE_GROUPS = [
  'Business Analyst',
  'Customer Service',
  'Data Engineering',
  'Finance',
  'Human Resources',
  'Information Security',
  'Legal',
  'Marketing',
  'Product Design',
  'Software Engineering',
] as const;

export interface Employee {
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  birthDate: Date;
  basicSalary: number;
  status: EmployeeStatus;
  group: string;
  description: Date;
}