import { EmployeeStatus } from '@modules/registration/employee/models/employee-list.response';

export interface EmployeeFilter {
  search?: string;
  status?: EmployeeStatus | '';
  role?: string;
  admissionDateStart?: string;
  admissionDateEnd?: string;
}
