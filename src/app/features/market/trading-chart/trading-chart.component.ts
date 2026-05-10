import { AfterViewInit, Component, ElementRef, ViewChild, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { createChart, ColorType, CandlestickSeries } from 'lightweight-charts';
import { Subscription } from 'rxjs';
import { MarketStreamService } from '../services/market-stream.service';

@Component({
  selector: 'app-trading-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trading-chart.component.html',
  styleUrls: ['./trading-chart.component.scss'],
})
export class TradingChartComponent implements AfterViewInit, OnDestroy {
  @ViewChild('chartContainer', { static: true })
  chartContainer!: ElementRef;

  private candleSeries: any;
  private subscription!: Subscription;
  private candleIndex = 6;
  private tickCount = 0;

  private lastCandle = {
    time: '2026-05-06',
    open: 139,
    high: 140,
    low: 138,
    close: 139,
  };

  constructor(private marketStreamService: MarketStreamService) {}

  ngAfterViewInit(): void {
    const chart = createChart(this.chartContainer.nativeElement, {
      width: 1000,
      height: 420,
      layout: {
        background: {
          type: ColorType.Solid,
          color: '#081121',
        },
        textColor: '#d1d4dc',
      },
      grid: {
        vertLines: { color: '#132238' },
        horzLines: { color: '#132238' },
      },
      crosshair: { mode: 0 },
      rightPriceScale: { borderColor: '#1d2a3a' },
      timeScale: { borderColor: '#1d2a3a' },
    });

    this.candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: '#00e676',
      downColor: '#ff5252',
      borderVisible: false,
      wickUpColor: '#00e676',
      wickDownColor: '#ff5252',
    });

    this.candleSeries.setData([
      { time: '2026-05-01', open: 132.5, high: 135, low: 131, close: 134 },
      { time: '2026-05-02', open: 134, high: 136, low: 133, close: 135 },
      { time: '2026-05-03', open: 135, high: 138, low: 134, close: 137 },
      { time: '2026-05-04', open: 137, high: 139, low: 136, close: 138 },
      { time: '2026-05-05', open: 138, high: 140, low: 137, close: 139 },
    ]);

    this.startRealtime();
  }

  startRealtime(): void {
    this.subscription = this.marketStreamService.streamPrice().subscribe((price) => {
      this.tickCount++;

      this.lastCandle = {
        ...this.lastCandle,
        close: price,
        high: Math.max(this.lastCandle.high, price),
        low: Math.min(this.lastCandle.low, price),
      };

      this.candleSeries.update(this.lastCandle);

      if (this.tickCount >= 5) {
        this.createNewCandle(price);
        this.tickCount = 0;
      }
    });
  }

  createNewCandle(currentPrice: number): void {
    const nextDay = `2026-05-${this.candleIndex.toString().padStart(2, '0')}`;

    this.lastCandle = {
      time: nextDay,
      open: currentPrice,
      high: currentPrice,
      low: currentPrice,
      close: currentPrice,
    };

    this.candleSeries.update(this.lastCandle);
    this.candleIndex++;
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
