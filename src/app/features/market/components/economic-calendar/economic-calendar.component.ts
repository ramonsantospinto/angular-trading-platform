import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-economic-calendar',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './economic-calendar.component.html',

  styleUrls: ['./economic-calendar.component.scss'],
})
export class EconomicCalendarComponent {
  eventos = [
    {
      horario: '08:30',

      pais: '🇺🇸',

      evento: 'Payroll',

      impacto: 'alto',
    },
    {
      horario: '09:00',

      pais: '🇧🇷',

      evento: 'IPCA',

      impacto: 'medio',
    },
    {
      horario: '11:00',

      pais: '🇪🇺',

      evento: 'Inflação Zona do Euro',

      impacto: 'medio',
    },
    {
      horario: '15:00',

      pais: '🇺🇸',

      evento: 'Decisão de Juros FED',

      impacto: 'alto',
    },
    {
      horario: '18:00',

      pais: '🇧🇷',

      evento: 'Ata do COPOM',

      impacto: 'baixo',
    },
  ];
}
