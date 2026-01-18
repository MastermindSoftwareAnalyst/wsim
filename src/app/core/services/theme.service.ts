import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { StorageService } from './storage.service';

export type Theme = 'dark' | 'light' | 'system';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_KEY = 'app_theme';
  private readonly DEFAULT_THEME: Theme = 'system';

  private themeSubject = new BehaviorSubject<Theme>(this.DEFAULT_THEME);
  theme$ = this.themeSubject.asObservable();

  private mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  constructor(private storage: StorageService) {}

  initTheme(): void {
    const savedTheme = this.storage.get(this.THEME_KEY) as Theme | null;
    const theme = savedTheme ?? this.DEFAULT_THEME;

    this.themeSubject.next(theme);
    this.applyTheme(theme);

    // Listen to OS theme changes ONLY when theme = system
    this.mediaQuery.addEventListener('change', () => {
      if (this.themeSubject.value === 'system') {
        this.applyTheme('system');
      }
    });
  }

  setTheme(theme: Theme): void {
    this.themeSubject.next(theme);
    this.storage.set(this.THEME_KEY, theme);
    this.applyTheme(theme);
  }

  toggleTheme(): void {
    const current = this.themeSubject.value;

    const next: Theme =
      current === 'light' ? 'dark' :
      current === 'dark' ? 'system' :
      'light';

    this.setTheme(next);
  }

  private applyTheme(theme: Theme): void {
    const isDark =
      theme === 'dark' ||
      (theme === 'system' && this.mediaQuery.matches);

    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.classList.toggle('light', !isDark);

    document.body.classList.toggle('dark', isDark);
    document.body.classList.toggle('light', !isDark);
  }

  get currentTheme(): Theme {
    return this.themeSubject.value;
  }

  get isDarkMode(): boolean {
    return (
      this.themeSubject.value === 'dark' ||
      (this.themeSubject.value === 'system' && this.mediaQuery.matches)
    );
  }
}
