import { inject, Injectable } from '@angular/core';
import { ThemeStore } from './theme-store';
import { ThemeMode } from '../model/theme.model';

@Injectable({ providedIn: 'root' })
export class ThemeFacade {
  private readonly store = inject(ThemeStore);
  mode = this.store.mode;

  setTheme(mode: ThemeMode) {
    this.store.setTheme(mode);
  }

  toggleTheme() {
    const next = this.store.mode() === 'dark' ? 'light' : 'dark';
    this.store.setTheme(next);
  }
}
