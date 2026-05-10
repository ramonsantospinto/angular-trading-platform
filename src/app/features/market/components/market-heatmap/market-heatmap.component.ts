import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { interval } from 'rxjs';

@Component({
  selector: 'app-market-heatmap',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './market-heatmap.component.html',

  styleUrls: ['./market-heatmap.component.scss'],
})
export class MarketHeatmapComponent implements OnInit {
  ativos = [
    {
      nome: 'PETR4',
      variacao: 2.14,
      tamanho: 'large',
    },
    {
      nome: 'VALE3',
      variacao: -1.82,
      tamanho: 'medium',
    },
    {
      nome: 'ITUB4',
      variacao: 0.94,
      tamanho: 'small',
    },
    {
      nome: 'BTC',
      variacao: 5.1,
      tamanho: 'large',
    },
    {
      nome: 'ETH',
      variacao: -2.04,
      tamanho: 'medium',
    },
    {
      nome: 'WINM26',
      variacao: 1.22,
      tamanho: 'medium',
    },
  ];

  ngOnInit(): void {
    interval(2500).subscribe(() => {
      this.updateHeatmap();
    });
  }

  updateHeatmap(): void {
    this.ativos = this.ativos.map((ativo) => {
      const variation = (Math.random() - 0.5) * 2;

      return {
        ...ativo,

        variacao: Number((ativo.variacao + variation).toFixed(2)),
      };
    });
  }
}
