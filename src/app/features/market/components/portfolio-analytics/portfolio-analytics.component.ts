import { Component, OnInit, OnDestroy, LOCALE_ID } from '@angular/core';
import { CommonModule, registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { interval, Subscription } from 'rxjs';

registerLocaleData(localePt);

@Component({
  selector: 'app-portfolio-analytics',
  standalone: true,
  imports: [CommonModule],
  providers: [{ provide: LOCALE_ID, useValue: 'pt-BR' }],
  templateUrl: './portfolio-analytics.component.html',
  styleUrls: ['./portfolio-analytics.component.scss'],
})
export class PortfolioAnalyticsComponent implements OnInit, OnDestroy {
  protected readonly Math = Math;

  patrimonio = 182450;
  lucroAcumulado = 18.2;
  drawdown = -3.4;
  performanceMensal = [4.2, 2.1, -1.8, 3.6, 5.4, 2.8];

  private updateSubscription!: Subscription;

  ngOnInit(): void {
    this.updateSubscription = interval(3000).subscribe(() => {
      this.updateAnalytics();
    });
  }

  updateAnalytics(): void {
    const variation = (Math.random() - 0.5) * 2000;

    this.patrimonio = Number((this.patrimonio + variation).toFixed(0));
    this.lucroAcumulado = Number((this.lucroAcumulado + (Math.random() - 0.5)).toFixed(2));
    this.drawdown = Number((this.drawdown + (Math.random() - 0.5)).toFixed(2));
  }

  ngOnDestroy(): void {
    if (this.updateSubscription) {
      this.updateSubscription.unsubscribe();
    }
  }
}
