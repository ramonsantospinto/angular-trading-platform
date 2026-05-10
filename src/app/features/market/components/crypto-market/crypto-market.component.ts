import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { interval } from 'rxjs';

@Component({
  selector: 'app-crypto-market',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './crypto-market.component.html',

  styleUrls: ['./crypto-market.component.scss'],
})
export class CryptoMarketComponent implements OnInit {
  cryptos = [
    {
      nome: 'BTC',

      preco: 534000,

      variacao: 4.2,

      marketCap: '10.5T',
    },
    {
      nome: 'ETH',

      preco: 18200,

      variacao: 2.1,

      marketCap: '4.2T',
    },
    {
      nome: 'SOL',

      preco: 820,

      variacao: -1.8,

      marketCap: '820B',
    },
    {
      nome: 'BNB',

      preco: 3200,

      variacao: 1.2,

      marketCap: '610B',
    },
  ];

  btcDominancia = 52.4;

  volume24h = 18.2;

  ngOnInit(): void {
    interval(2500).subscribe(() => {
      this.updateCrypto();
    });
  }

  updateCrypto(): void {
    this.cryptos = this.cryptos.map((crypto) => {
      const variation = (Math.random() - 0.5) * 2;

      return {
        ...crypto,

        preco: Number((crypto.preco + variation * 100).toFixed(2)),

        variacao: Number((crypto.variacao + variation / 10).toFixed(2)),
      };
    });

    this.btcDominancia = Number((this.btcDominancia + (Math.random() - 0.5)).toFixed(2));

    this.volume24h = Number((this.volume24h + Math.random()).toFixed(1));
  }
}
