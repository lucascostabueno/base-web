import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router, Routes } from '@angular/router';
import { SIDENAV_SECTIONS } from './constants/sidenav.constants';
import { SidenavComponent } from './sidenav.component';

@Component({ template: '' })
class DummyRouteComponent {}

const TEST_ROUTES: Routes = [
  { path: 'dashboard', component: DummyRouteComponent },
  { path: 'cadastros/colaboradores', component: DummyRouteComponent },
  { path: 'configuracoes/perfis', component: DummyRouteComponent },
  { path: 'configuracoes/perfis/novo', component: DummyRouteComponent },
  { path: 'configuracoes/usuarios', component: DummyRouteComponent },
  { path: 'configuracoes/empresas', component: DummyRouteComponent },
];

describe('SidenavComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidenavComponent],
      providers: [provideRouter(TEST_ROUTES)],
    }).compileComponents();
  });

  async function createComponent(
    initialUrl?: string,
  ): Promise<ComponentFixture<SidenavComponent>> {
    if (initialUrl) {
      const router = TestBed.inject(Router);
      await router.navigateByUrl(initialUrl);
    }

    const fixture = TestBed.createComponent(SidenavComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    return fixture;
  }

  function findMenuLink(
    fixture: ComponentFixture<SidenavComponent>,
    text: string,
  ): HTMLAnchorElement {
    const links = Array.from(
      fixture.nativeElement.querySelectorAll('a.menu-link'),
    ) as HTMLAnchorElement[];
    const match = links.find((link) => link.textContent?.trim() === text);
    if (!match) {
      throw new Error(`Menu link "${text}" not found`);
    }
    return match;
  }

  function findSubMenu(link: HTMLAnchorElement): HTMLUListElement {
    const subMenu = link.nextElementSibling as HTMLUListElement | null;
    if (!subMenu || !subMenu.classList.contains('sub-menu')) {
      throw new Error('Submenu element not found');
    }
    return subMenu;
  }

  it('should create', async () => {
    const fixture = await createComponent();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render all sections, items and subitems from SIDENAV_SECTIONS', async () => {
    const fixture = await createComponent();
    const titles = Array.from(
      fixture.nativeElement.querySelectorAll('li.menu-title'),
    ).map((el) => (el as HTMLElement).textContent?.trim());

    expect(titles).toEqual(SIDENAV_SECTIONS.map((section) => section.title));

    for (const section of SIDENAV_SECTIONS) {
      for (const item of section.items) {
        expect(findMenuLink(fixture, item.label)).toBeTruthy();

        for (const child of item.children ?? []) {
          expect(findMenuLink(fixture, child.label)).toBeTruthy();
        }
      }
    }
  });

  it('should start with all submenus collapsed on dashboard route', async () => {
    const fixture = await createComponent('/dashboard');
    const cadastrosLink = findMenuLink(fixture, 'Cadastros');
    const configuracoesLink = findMenuLink(fixture, 'Configurações');

    expect(cadastrosLink.classList.contains('open')).toBe(false);
    expect(findSubMenu(cadastrosLink).classList.contains('hidden')).toBe(true);
    expect(configuracoesLink.classList.contains('open')).toBe(false);
    expect(findSubMenu(configuracoesLink).classList.contains('hidden')).toBe(
      true,
    );
  });

  it('should toggle submenu open and closed on click and prevent default navigation', async () => {
    const fixture = await createComponent('/dashboard');
    const cadastrosLink = findMenuLink(fixture, 'Cadastros');
    const cadastrosSubMenu = findSubMenu(cadastrosLink);

    const openEvent = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
    });
    cadastrosLink.dispatchEvent(openEvent);
    fixture.detectChanges();

    expect(openEvent.defaultPrevented).toBe(true);
    expect(cadastrosLink.classList.contains('open')).toBe(true);
    expect(cadastrosSubMenu.classList.contains('hidden')).toBe(false);

    cadastrosLink.click();
    fixture.detectChanges();

    expect(cadastrosLink.classList.contains('open')).toBe(false);
    expect(cadastrosSubMenu.classList.contains('hidden')).toBe(true);
  });

  it('should keep only one submenu open at a time (accordion behavior)', async () => {
    const fixture = await createComponent('/dashboard');
    const cadastrosLink = findMenuLink(fixture, 'Cadastros');
    const configuracoesLink = findMenuLink(fixture, 'Configurações');

    cadastrosLink.click();
    fixture.detectChanges();

    expect(cadastrosLink.classList.contains('open')).toBe(true);
    expect(configuracoesLink.classList.contains('open')).toBe(false);

    configuracoesLink.click();
    fixture.detectChanges();

    expect(cadastrosLink.classList.contains('open')).toBe(false);
    expect(findSubMenu(cadastrosLink).classList.contains('hidden')).toBe(true);
    expect(configuracoesLink.classList.contains('open')).toBe(true);
    expect(findSubMenu(configuracoesLink).classList.contains('hidden')).toBe(
      false,
    );
  });

  it('should open matching submenu automatically when initialized on a nested child route', async () => {
    const fixture = await createComponent('/configuracoes/perfis/novo');
    const cadastrosLink = findMenuLink(fixture, 'Cadastros');
    const configuracoesLink = findMenuLink(fixture, 'Configurações');

    expect(configuracoesLink.classList.contains('open')).toBe(true);
    expect(findSubMenu(configuracoesLink).classList.contains('hidden')).toBe(
      false,
    );
    expect(cadastrosLink.classList.contains('open')).toBe(false);
    expect(findSubMenu(cadastrosLink).classList.contains('hidden')).toBe(true);
  });

  it('should bind routerLink hrefs on navigable menu items', async () => {
    const fixture = await createComponent('/dashboard');

    expect(findMenuLink(fixture, 'Dashboard').getAttribute('href')).toBe(
      '/dashboard',
    );
    expect(findMenuLink(fixture, 'Colaboradores').getAttribute('href')).toBe(
      '/cadastros/colaboradores',
    );
    expect(findMenuLink(fixture, 'Perfis').getAttribute('href')).toBe(
      '/configuracoes/perfis',
    );
    expect(findMenuLink(fixture, 'Usuários').getAttribute('href')).toBe(
      '/configuracoes/usuarios',
    );
    expect(findMenuLink(fixture, 'Empresas').getAttribute('href')).toBe(
      '/configuracoes/empresas',
    );
  });
});
