import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { interval } from 'rxjs';

@Component({
  selector: 'app-market-pulse',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './market-pulse.component.html',

  styleUrls: ['./market-pulse.component.scss'],
})
export class MarketPulseComponent implements OnInit {
  indicadores = [
    {
      nome: 'IBOV',

      valor: 132450,

      variacao: 1.24,
    },
    {
      nome: 'NASDAQ',

      valor: 18420,

      variacao: 0.84,
    },
    {
      nome: 'BTC',

      valor: 534000,

      variacao: 3.18,
    },
  ];

  volumeFinanceiro = 4.2;

  ativosAlta = 152;

  ativosBaixa = 87;

  ngOnInit(): void {
    interval(2000).subscribe(() => {
      this.updateMarket();
    });
  }

  updateMarket(): void {
    this.indicadores = this.indicadores.map((indicador) => {
      const variation = (Math.random() - 0.5) * 2;

      return {
        ...indicador,

        valor: Number((indicador.valor + variation * 100).toFixed(2)),

        variacao: Number((indicador.variacao + variation / 10).toFixed(2)),
      };
    });

    this.volumeFinanceiro = Number((this.volumeFinanceiro + Math.random()).toFixed(1));

    this.ativosAlta = Math.floor(140 + Math.random() * 30);

    this.ativosBaixa = Math.floor(70 + Math.random() * 30);
  }
}
