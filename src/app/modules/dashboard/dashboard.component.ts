import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.component.scss',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  ngAfterViewInit() {
    // Aguarda um pequeno ciclo para garantir que a DOM do componente foi injetada
    setTimeout(() => {
      const script = document.createElement('script');
      script.src = 'assets/js/pages/dashboard.js';
      script.async = true;
      document.body.appendChild(script);
    }, 200);
  }
}
