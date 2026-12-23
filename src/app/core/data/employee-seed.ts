import { Employee, EMPLOYEE_GROUPS, EMPLOYEE_STATUSES } from '../models/employee';

const TOTAL_EMPLOYEES = 120;

const FIRST_NAMES = [
  'Irvan', 'Alex', 'Ima', 'Sidiq', 'Joko', 'Fajar', 'Ayat'
];

const LAST_NAMES = [
  'Reza', 'Noerdin', 'Riza', 'Ahmad', 'Anwar', 'Hidayat', 'Pur'
];

function createEmployee(index: number): Employee {
  const cycle = Math.floor(index / FIRST_NAMES.length);
  const firstName = FIRST_NAMES[index % FIRST_NAMES.length];
  const lastName = LAST_NAMES[(index + cycle) % LAST_NAMES.length];
  const username = `${firstName}_${lastName}`.toLowerCase();

  return {
    username,
    firstName,
    lastName,
    email: `${username}@example.com`,
    birthDate: new Date(1980 + (index % 25), index % 12, 1 + (index % 28), 8 + (index % 10)),
    basicSalary: 5_000_000 + ((index * 375_500) % 20_000_000),
    status: EMPLOYEE_STATUSES[index % EMPLOYEE_STATUSES.length],
    group: EMPLOYEE_GROUPS[index % EMPLOYEE_GROUPS.length],
    description: new Date(2020 + (index % 6), (index * 5) % 12, 1 + ((index * 3) % 28), 9),
  };
}

export function createDummyEmployees(): Employee[] {
  return Array.from({ length: TOTAL_EMPLOYEES }, (_, index) => createEmployee(index));
}