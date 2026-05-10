import { Component } from '@angular/core';

import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-topbar',

  standalone: true,

  templateUrl: './topbar.component.html',

  styleUrls: ['./topbar.component.scss'],
})
export class TopbarComponent {
  constructor(public themeService: ThemeService) {}

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
