import { Injectable, effect, inject } from '@angular/core';
import { ThemeStore } from './theme-store';

@Injectable({ providedIn: 'root' })
export class ThemeEngine {
  private readonly store = inject(ThemeStore);

  constructor() {
    effect(() => {
      const mode = this.store.mode();

      // 1. Apply theme to DOM
      document.documentElement.setAttribute('data-theme', mode);

      // 2. Persist
      localStorage.setItem('theme', mode);

      // 3. Sync tabs
      this.syncTabs(mode);
    });

    this.listenStorage();
  }

  private syncTabs(mode: string) {
    window.dispatchEvent(
      new StorageEvent('storage', {
        key: 'theme',
        newValue: mode,
      }),
    );
  }

  private listenStorage() {
    window.addEventListener('storage', (event) => {
      if (event.key === 'theme' && event.newValue) {
        this.store.setTheme(event.newValue as any);
      }
    });
  }
}
