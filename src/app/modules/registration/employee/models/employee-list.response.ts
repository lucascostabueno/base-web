export type EmployeeStatus = 'ACTIVE' | 'INACTIVE';

export interface EmployeeListResponse {
  id: number;
  name: string;
  role: string;
  status: EmployeeStatus;
  admissionDate: string;
  address: string;
}
