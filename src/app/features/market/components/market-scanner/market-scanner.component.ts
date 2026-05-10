import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { interval } from 'rxjs';

@Component({
  selector: 'app-market-scanner',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './market-scanner.component.html',

  styleUrls: ['./market-scanner.component.scss'],
})
export class MarketScannerComponent implements OnInit {
  ativos = [
    {
      ativo: 'PETR4',

      sinal: 'Forte Compra',

      volume: '1.2B',

      volatilidade: 'Alta',

      tendencia: 'Bullish',
    },
    {
      ativo: 'BTC',

      sinal: 'Rompimento',

      volume: '8.5B',

      volatilidade: 'Alta',

      tendencia: 'Bullish',
    },
    {
      ativo: 'VALE3',

      sinal: 'Volume Alto',

      volume: '980M',

      volatilidade: 'Média',

      tendencia: 'Lateral',
    },
    {
      ativo: 'WINM26',

      sinal: 'Alta Volatilidade',

      volume: '2.1B',

      volatilidade: 'Muito Alta',

      tendencia: 'Bearish',
    },
  ];

  ngOnInit(): void {
    interval(4000).subscribe(() => {
      this.updateScanner();
    });
  }

  updateScanner(): void {
    const sinais = [
      'Forte Compra',
      'Rompimento',
      'Volume Alto',
      'Alta Volatilidade',
      'Pullback',
      'Momentum',
    ];

    const tendencias = ['Bullish', 'Bearish', 'Lateral'];

    this.ativos = this.ativos.map((ativo) => {
      return {
        ...ativo,

        sinal: sinais[Math.floor(Math.random() * sinais.length)],

        tendencia: tendencias[Math.floor(Math.random() * tendencias.length)],
      };
    });
  }
}
