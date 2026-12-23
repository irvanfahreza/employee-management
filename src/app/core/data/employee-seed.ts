import { Employee, EmployeeStatus } from '../models/employee';

const TOTAL_EMPLOYEES = 120;

const FIRST_NAMES = [
  'Irvan', 'Alex', 'Ima', 'Sidiq', 'Joko', 'Fajar',
  'Ayat', 'Bella', 'Citra', 'Dimas', 'Gita', 'Hendra',
];

const LAST_NAMES = [
  'Reza', 'Noerdin', 'Riza', 'Ahmad', 'Anwar',
  'Hidayat', 'Pur', 'Pratama', 'Santoso', 'Wijaya',
];

const STATUS_PATTERN: EmployeeStatus[] = [
  'Active', 'Active', 'Active', 'Probation', 'Active', 'Active', 'Inactive',
];

const GROUP_PATTERN = [
  'Software Engineering', 'Software Engineering', 'Software Engineering',
  'Customer Service', 'Customer Service', 'Customer Service',
  'Finance', 'Finance',
  'Marketing', 'Marketing',
  'Business Analyst',
  'Data Engineering',
  'Human Resources',
  'Information Security',
  'Legal',
  'Product Design',
];

function createEmployee(index: number): Employee {
  const firstName = FIRST_NAMES[index % FIRST_NAMES.length];
  const lastName = LAST_NAMES[Math.floor(index / FIRST_NAMES.length)];
  const username = `${firstName}_${lastName}`.toLowerCase();

  return {
    username,
    firstName,
    lastName,
    email: `${username}@example.com`,
    birthDate: new Date(1980 + (index % 25), index % 12, 1 + (index % 28), 8 + (index % 10)),
    basicSalary: 5_000_000 + ((index * 375_500) % 20_000_000),
    status: STATUS_PATTERN[index % STATUS_PATTERN.length],
    group: GROUP_PATTERN[index % GROUP_PATTERN.length],
    description: new Date(2020 + (index % 6), (index * 5) % 12, 1 + ((index * 3) % 28), 9),
  };
}

export function createDummyEmployees(): Employee[] {
  return Array.from({ length: TOTAL_EMPLOYEES }, (_, index) => createEmployee(index));
}
