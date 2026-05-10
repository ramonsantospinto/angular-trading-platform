import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard-page',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './dashboard-page.component.html',

  styleUrls: ['./dashboard-page.component.scss'],
})
export class DashboardPageComponent {
  patrimonioTotal = 158750.45;

  rentabilidadeMensal = 12.8;

  ativos = [
    {
      nome: 'PETR4',
      preco: 'R$ 36,82',
      variacao: '+2.14%',
    },
    {
      nome: 'VALE3',
      preco: 'R$ 61,22',
      variacao: '+1.02%',
    },
    {
      nome: 'BTC',
      preco: 'R$ 534.000',
      variacao: '+5.84%',
    },
    {
      nome: 'ETH',
      preco: 'R$ 18.200',
      variacao: '+3.21%',
    },
  ];
}
