import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { APP_NAME, APP_VERSION, APP_COPYRIGHT } from '../../constants/constants';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [MatCardModule, MatButtonModule],
  template: `
    <div class="about-container">
      <mat-card class="about-card">
        <mat-card-header>
          <mat-card-title>{{ appName }}</mat-card-title>
          <mat-card-subtitle>Version {{ appVersion }}</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p>
            A modern Angular 19 web application for managing product inventory,
            stock levels, and generating reports. Migrated from a legacy VB6
            desktop application while preserving all original functionality.
          </p>
          <p>
            <strong>Features:</strong> Login/Authentication, Dashboard, Product CRUD,
            Reports (Stock Summary, Low Stock Alert, Inventory Valuation, Category Breakdown),
            CSV Export, and Role-Based Access Control (Admin / Manager / Clerk).
          </p>
          <p class="copyright">{{ appCopyright }}</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .about-container { display: flex; justify-content: center; padding-top: 48px; }
    .about-card { max-width: 600px; width: 100%; }
    mat-card-content p { line-height: 1.6; margin-bottom: 16px; }
    .copyright { text-align: center; color: #666; font-size: 13px; margin-top: 24px; }
  `]
})
export class AboutComponent {
  appName = APP_NAME;
  appVersion = APP_VERSION;
  appCopyright = APP_COPYRIGHT;
}
