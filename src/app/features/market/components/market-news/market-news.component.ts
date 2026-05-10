import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { interval } from 'rxjs';

@Component({
  selector: 'app-market-news',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './market-news.component.html',

  styleUrls: ['./market-news.component.scss'],
})
export class MarketNewsComponent implements OnInit {
  noticias = [
    {
      titulo: 'Petrobras sobe após alta do petróleo',

      impacto: 'positivo',
    },
    {
      titulo: 'Nasdaq recua com pressão dos juros',

      impacto: 'negativo',
    },
    {
      titulo: 'Bitcoin dispara após fluxo institucional',

      impacto: 'positivo',
    },
    {
      titulo: 'Banco Central sinaliza manutenção da Selic',

      impacto: 'neutro',
    },
  ];

  private newsPool = [
    {
      titulo: 'Dólar opera em queda frente ao real',

      impacto: 'positivo',
    },
    {
      titulo: 'Mercado reduz projeção de inflação',

      impacto: 'positivo',
    },
    {
      titulo: 'Ações de tecnologia pressionam Nasdaq',

      impacto: 'negativo',
    },
    {
      titulo: 'Fluxo estrangeiro aumenta na bolsa brasileira',

      impacto: 'positivo',
    },
    {
      titulo: 'Bitcoin apresenta forte volatilidade',

      impacto: 'negativo',
    },
  ];

  ngOnInit(): void {
    interval(5000).subscribe(() => {
      this.generateNews();
    });
  }

  generateNews(): void {
    const randomNews = this.newsPool[Math.floor(Math.random() * this.newsPool.length)];

    this.noticias = [randomNews, ...this.noticias.slice(0, 4)];
  }
}
