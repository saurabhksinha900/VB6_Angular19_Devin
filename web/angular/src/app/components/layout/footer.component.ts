import { Component, Input } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [MatToolbarModule],
  template: `
    <mat-toolbar class="footer">
      <span>{{ statusMessage }}</span>
    </mat-toolbar>
  `,
  styles: [`
    .footer {
      font-size: 13px;
      height: 36px;
      background: #e8eaf6;
      color: #333;
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 100;
    }
  `]
})
export class FooterComponent {
  @Input() statusMessage = 'Ready';
}
