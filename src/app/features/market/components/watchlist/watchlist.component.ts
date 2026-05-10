import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { interval } from 'rxjs';

@Component({
  selector: 'app-watchlist',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './watchlist.component.html',

  styleUrls: ['./watchlist.component.scss'],
})
export class WatchlistComponent implements OnInit {
  ativos = [
    {
      nome: 'PETR4',
      preco: 36.82,
      variacao: 2.14,
    },
    {
      nome: 'VALE3',
      preco: 61.22,
      variacao: -0.84,
    },
    {
      nome: 'BTC',
      preco: 534000,
      variacao: 5.12,
    },
    {
      nome: 'ETH',
      preco: 18200,
      variacao: -1.22,
    },
    {
      nome: 'WINM26',
      preco: 133650,
      variacao: 0.74,
    },
  ];

  ngOnInit(): void {
    interval(1500).subscribe(() => {
      this.updatePrices();
    });
  }

  updatePrices(): void {
    this.ativos = this.ativos.map((ativo) => {
      const variation = (Math.random() - 0.5) * 2;

      const novoPreco = ativo.preco + variation;

      const novaVariacao = ativo.variacao + variation / 10;

      return {
        ...ativo,

        preco: Number(novoPreco.toFixed(2)),

        variacao: Number(novaVariacao.toFixed(2)),
      };
    });
  }
}
