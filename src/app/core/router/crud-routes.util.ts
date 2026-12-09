import { Type } from '@angular/core';
import { Routes } from '@angular/router';
import {
  BreadcrumbItem,
  PageTitleData,
} from '@shared/components/page-title/models/page-title.model';

export interface CrudComponents {
  list: Type<unknown>;
  form: Type<unknown>;
}

export interface CrudRouteMetadata {
  moduleLabel?: string;
  pluralLabel: string;
  singularLabel: string;
  baseRoute: string;
  homeLabel?: string;
  homeRoute?: string;
}

const DEFAULT_HOME_LABEL = 'Início';
const DEFAULT_HOME_ROUTE = '/dashboard';

function buildBaseBreadcrumbs(metadata: CrudRouteMetadata): BreadcrumbItem[] {
  const breadcrumbs: BreadcrumbItem[] = [
    {
      label: metadata.homeLabel ?? DEFAULT_HOME_LABEL,
      route: metadata.homeRoute ?? DEFAULT_HOME_ROUTE,
    },
  ];

  if (metadata.moduleLabel) {
    breadcrumbs.push({ label: metadata.moduleLabel });
  }

  return breadcrumbs;
}

function buildCrudPageData(
  metadata: CrudRouteMetadata | undefined,
  action?: { titlePrefix: string; breadcrumbLabel: string },
): PageTitleData | undefined {
  if (!metadata) {
    return undefined;
  }

  const baseBreadcrumbs = buildBaseBreadcrumbs(metadata);

  if (!action) {
    return {
      title: metadata.pluralLabel,
      breadcrumbs: [...baseBreadcrumbs, { label: metadata.pluralLabel }],
    };
  }

  return {
    title: `${action.titlePrefix} ${metadata.singularLabel}`,
    breadcrumbs: [
      ...baseBreadcrumbs,
      { label: metadata.pluralLabel, route: metadata.baseRoute },
      { label: action.breadcrumbLabel },
    ],
  };
}

export function createCrudRoutes(
  components: CrudComponents,
  metadata?: CrudRouteMetadata,
): Routes {
  return [
    {
      path: '',
      component: components.list,
      data: buildCrudPageData(metadata),
    },
    {
      path: 'novo',
      component: components.form,
      data: buildCrudPageData(metadata, {
        titlePrefix: 'Novo',
        breadcrumbLabel: 'Novo',
      }),
    },
    {
      path: ':id/editar',
      component: components.form,
      data: buildCrudPageData(metadata, {
        titlePrefix: 'Editar',
        breadcrumbLabel: 'Editar',
      }),
    },
    {
      path: ':id',
      component: components.form,
      data: buildCrudPageData(metadata, {
        titlePrefix: 'Detalhes de',
        breadcrumbLabel: 'Detalhes',
      }),
    },
  ];
}
