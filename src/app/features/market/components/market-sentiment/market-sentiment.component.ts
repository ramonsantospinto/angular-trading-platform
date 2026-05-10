import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { interval } from 'rxjs';

@Component({
  selector: 'app-market-sentiment',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './market-sentiment.component.html',

  styleUrls: ['./market-sentiment.component.scss'],
})
export class MarketSentimentComponent implements OnInit {
  fearGreed = 72;

  compradores = 68;

  vendedores = 32;

  volatilidade = 'Alta';

  tendencia = 'Bullish';

  ngOnInit(): void {
    interval(3000).subscribe(() => {
      this.updateSentiment();
    });
  }

  updateSentiment(): void {
    this.fearGreed = Math.floor(40 + Math.random() * 60);

    this.compradores = Math.floor(50 + Math.random() * 40);

    this.vendedores = 100 - this.compradores;

    const tendencias = ['Bullish', 'Bearish', 'Lateral'];

    const volatilidades = ['Baixa', 'Média', 'Alta'];

    this.tendencia = tendencias[Math.floor(Math.random() * tendencias.length)];

    this.volatilidade = volatilidades[Math.floor(Math.random() * volatilidades.length)];
  }
}
