import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-trader-performance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trader-performance.component.html',
  styleUrls: ['./trader-performance.component.scss'],
})
export class TraderPerformanceComponent {
  pnlDiario: number = 2450;
}
