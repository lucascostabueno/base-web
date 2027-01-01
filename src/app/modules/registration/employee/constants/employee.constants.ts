import {
  EmployeeListResponse,
  EmployeeStatus,
} from '@modules/registration/employee/models/employee-list.response';
import { DropdownButtonItem } from '@shared/components/dropdown-button/models/dropdown-button.model';
import { TableColumn } from '@shared/components/table/models/table.model';

export const EMPLOYEE_CONSTANTS = {
  API_URL: '/api/v1/employees',
  DEFAULT_PAGE_SIZE: 5,
  STATUS_LABELS: {
    ACTIVE: 'Ativo',
    INACTIVE: 'Inativo',
  } satisfies Record<EmployeeStatus, string>,
  STATUS_OPTIONS: [
    { value: '', label: 'Todos' },
    { value: 'ACTIVE', label: 'Ativo' },
    { value: 'INACTIVE', label: 'Inativo' },
  ],
  FILTER_LABELS: {
    status: 'Status',
    role: 'Cargo',
    admissionDateStart: 'Admissão (Início)',
    admissionDateEnd: 'Admissão (Fim)',
  },
  EXPORT_ITEMS: [
    {
      id: 'excel',
      label: 'Exportar Excel',
      iconClass: 'text-success',
    },
    {
      id: 'pdf',
      label: 'Exportar PDF',
      iconClass: 'text-danger',
    },
  ] satisfies DropdownButtonItem[],
  COLUMNS: [
    { key: 'name', label: 'Nome', sortable: true },
    { key: 'role', label: 'Cargo', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'admissionDate', label: 'Admissão', sortable: true },
    { key: 'address', label: 'Endereço', sortable: true },
  ] satisfies TableColumn<EmployeeListResponse>[],
} as const;

export const MOCK_EMPLOYEES: readonly EmployeeListResponse[] = [
  { id: 1, name: 'John Brown', role: 'Analista', status: 'ACTIVE', admissionDate: '2024-01-15', address: 'New York No. 1 Lake Park' },
  { id: 2, name: 'Jim Green', role: 'Desenvolvedor', status: 'ACTIVE', admissionDate: '2024-02-10', address: 'London No. 1 Lake Park' },
  { id: 3, name: 'Joe Black', role: 'Designer', status: 'INACTIVE', admissionDate: '2023-11-20', address: 'Sidney No. 1 Lake Park' },
  { id: 4, name: 'Edward King', role: 'Analista', status: 'ACTIVE', admissionDate: '2024-03-05', address: 'LA No. 1 Lake Park' },
  { id: 5, name: 'Jim Red', role: 'Gerente', status: 'ACTIVE', admissionDate: '2023-08-12', address: 'Melbourne No. 1 Lake Park' },
  { id: 6, name: 'Ana Silva', role: 'Analista', status: 'ACTIVE', admissionDate: '2024-04-01', address: 'São Paulo - SP' },
  { id: 7, name: 'Carlos Souza', role: 'Desenvolvedor', status: 'ACTIVE', admissionDate: '2024-05-18', address: 'Curitiba - PR' },
  { id: 8, name: 'Mariana Costa', role: 'RH', status: 'INACTIVE', admissionDate: '2023-06-22', address: 'Belo Horizonte - MG' },
  { id: 9, name: 'Pedro Oliveira', role: 'Suporte', status: 'ACTIVE', admissionDate: '2024-06-30', address: 'Porto Alegre - RS' },
  { id: 10, name: 'Fernanda Lima', role: 'Analista', status: 'ACTIVE', admissionDate: '2024-07-14', address: 'Florianópolis - SC' },
  { id: 11, name: 'Lucas Pereira', role: 'Desenvolvedor', status: 'ACTIVE', admissionDate: '2024-08-09', address: 'Campinas - SP' },
  { id: 12, name: 'Juliana Rocha', role: 'Designer', status: 'ACTIVE', admissionDate: '2024-09-02', address: 'Recife - PE' },
  { id: 13, name: 'Rafael Alves', role: 'Gerente', status: 'INACTIVE', admissionDate: '2023-04-19', address: 'Salvador - BA' },
  { id: 14, name: 'Beatriz Mendes', role: 'Analista', status: 'ACTIVE', admissionDate: '2024-10-11', address: 'Brasília - DF' },
  { id: 15, name: 'Thiago Martins', role: 'Suporte', status: 'ACTIVE', admissionDate: '2024-11-25', address: 'Goiânia - GO' },
];
