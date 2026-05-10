import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private currentTheme = 'dark';

  constructor() {
    this.loadTheme();
  }

  toggleTheme(): void {
    this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';

    document.body.setAttribute('data-theme', this.currentTheme);

    localStorage.setItem('theme', this.currentTheme);
  }

  loadTheme(): void {
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme) {
      this.currentTheme = savedTheme;
    }

    document.body.setAttribute('data-theme', this.currentTheme);
  }

  getTheme(): string {
    return this.currentTheme;
  }
}
