import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar.component';
import { FooterComponent } from './footer.component';
import { InventoryService } from '../../services/inventory.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="main-content">
      <router-outlet></router-outlet>
    </main>
    <app-footer [statusMessage]="'Total products: ' + inventoryService.count()"></app-footer>
  `,
  styles: [`
    .main-content {
      padding: 24px;
      padding-bottom: 60px;
      max-width: 1200px;
      margin: 0 auto;
    }
  `]
})
export class LayoutComponent {
  constructor(public inventoryService: InventoryService) {}
}
