import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth.service';
import { Permission } from '../../models/user.model';
import { APP_NAME } from '../../constants/constants';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatToolbarModule, MatButtonModule, MatIconModule],
  template: `
    <mat-toolbar color="primary">
      <span class="app-title">{{ appName }}</span>
      <span class="spacer"></span>
      <nav class="nav-links">
        <a mat-button routerLink="/dashboard" routerLinkActive="active-link">
          <mat-icon>dashboard</mat-icon> Dashboard
        </a>
        @if (authService.hasPermission(Permission.CreateProduct) || authService.hasPermission(Permission.ViewProducts)) {
          <a mat-button routerLink="/products" routerLinkActive="active-link">
            <mat-icon>inventory_2</mat-icon> Products
          </a>
        }
        <a mat-button routerLink="/reports" routerLinkActive="active-link">
          <mat-icon>assessment</mat-icon> Reports
        </a>
        <a mat-button routerLink="/about" routerLinkActive="active-link">
          <mat-icon>info</mat-icon> About
        </a>
      </nav>
      <span class="spacer"></span>
      <span class="user-info">
        {{ authService.currentUser()?.fullName }} ({{ authService.currentUser()?.role }})
      </span>
      <button mat-icon-button (click)="onLogout()" matTooltip="Logout">
        <mat-icon>logout</mat-icon>
      </button>
    </mat-toolbar>
  `,
  styles: [`
    mat-toolbar { gap: 8px; }
    .app-title { font-weight: 500; white-space: nowrap; }
    .spacer { flex: 1 1 auto; }
    .nav-links { display: flex; gap: 4px; }
    .nav-links a { text-transform: none; }
    .active-link { background: rgba(255,255,255,0.15); }
    .user-info { font-size: 13px; margin-right: 8px; white-space: nowrap; }
    @media (max-width: 768px) {
      .user-info { display: none; }
      .nav-links a span { display: none; }
    }
  `]
})
export class NavbarComponent {
  appName = APP_NAME;
  Permission = Permission;

  constructor(public authService: AuthService) {}

  onLogout(): void {
    this.authService.logout();
    window.location.href = '/login';
  }
}
