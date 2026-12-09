export interface BreadcrumbItem {
  label: string;
  route?: string;
}

export interface PageTitleData {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
}
