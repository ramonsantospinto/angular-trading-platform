import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TradingChartComponent } from '../trading-chart/trading-chart.component';
import { WatchlistComponent } from '../components/watchlist/watchlist.component';
import { MarketPulseComponent } from '../components/market-pulse/market-pulse.component';
import { MarketHeatmapComponent } from '../components/market-heatmap/market-heatmap.component';
import { MarketNewsComponent } from '../components/market-news/market-news.component';
import { PortfolioAnalyticsComponent } from '../components/portfolio-analytics/portfolio-analytics.component';
import { CryptoMarketComponent } from '../components/crypto-market/crypto-market.component';
import { TraderPerformanceComponent } from '../components/trader-performance/trader-performance.component';
import { EconomicCalendarComponent } from '../components/economic-calendar/economic-calendar.component';
import { MarketSentimentComponent } from '../components/market-sentiment/market-sentiment.component';
import { MarketScannerComponent } from '../components/market-scanner/market-scanner.component';

@Component({
  selector: 'app-trading-page',
  standalone: true,
  imports: [
    CommonModule,
    TradingChartComponent,
    WatchlistComponent,
    MarketPulseComponent,
    MarketHeatmapComponent,
    MarketNewsComponent,
    PortfolioAnalyticsComponent,
    CryptoMarketComponent,
    TraderPerformanceComponent,
    EconomicCalendarComponent,
    MarketSentimentComponent,
    MarketScannerComponent,
  ],
  templateUrl: './trading-page.component.html',
  styleUrls: ['./trading-page.component.scss'],
})
export class TradingPageComponent {}
