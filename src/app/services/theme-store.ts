import { Injectable, signal, computed } from '@angular/core';
import { ThemeMode, ThemeState } from '../model/theme.model';

@Injectable({ providedIn: 'root' })
export class ThemeStore {
  private _state = signal<ThemeState>({
    mode: this.getInitialTheme(),
  });

  readonly state = this._state.asReadonly();

  readonly mode = computed(() => this._state().mode);

  setTheme(mode: ThemeMode) {
    this._state.update(() => ({ mode }));
  }

  private getInitialTheme(): ThemeMode {
    const saved = localStorage.getItem('theme') as ThemeMode;

    if (saved) return saved;

    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }
}
