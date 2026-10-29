import { Component } from '@angular/core';
import { FooterComponent } from '@layouts/components/footer/footer.component';
import { TopbarComponent } from '../components/topbar/topbar.component';
import { SidenavComponent } from '../components/sidenav/sidenav.component';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [FooterComponent, TopbarComponent, SidenavComponent, RouterOutlet],
  selector: 'app-admin-layout',
  styleUrl: './admin-layout.component.scss',
  templateUrl: './admin-layout.component.html',
})
export class AdminLayoutComponent {}
