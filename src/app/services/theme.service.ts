import { Injectable, computed, signal } from '@angular/core';

export type ColorScheme = 'dark' | 'light';

/**
 * Dark is the site's default look. Choosing light stores an override in localStorage;
 * switching back to dark removes it. The inline script in index.html applies the stored
 * value before Angular boots, so there is no flash of the wrong theme.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'color-scheme';
  private readonly defaultScheme: ColorScheme = 'dark';
  private readonly themeColors: Record<ColorScheme, string> = { dark: '#0b0f17', light: '#f7f8fa' };

  readonly scheme = signal<ColorScheme>(this.readStored());
  readonly isDark = computed(() => this.scheme() === 'dark');

  constructor() {
    this.apply(this.scheme());

    // Keep several open tabs in sync.
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', event => {
        if (event.key === this.storageKey) {
          const next: ColorScheme = event.newValue === 'light' ? 'light' : 'dark';
          this.scheme.set(next);
          this.apply(next);
        }
      });
    }
  }

  toggle(): void {
    const next: ColorScheme = this.isDark() ? 'light' : 'dark';
    this.scheme.set(next);
    this.apply(next);
    this.persist(next);
  }

  private readStored(): ColorScheme {
    try {
      return localStorage.getItem(this.storageKey) === 'light' ? 'light' : this.defaultScheme;
    } catch {
      return this.defaultScheme;
    }
  }

  private persist(scheme: ColorScheme): void {
    try {
      if (scheme === this.defaultScheme) {
        localStorage.removeItem(this.storageKey);
      } else {
        localStorage.setItem(this.storageKey, scheme);
      }
    } catch {
      // Storage may be blocked; the theme still applies for this visit.
    }
  }

  private apply(scheme: ColorScheme): void {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    if (scheme === 'light') {
      root.setAttribute('data-theme', 'light');
    } else {
      root.removeAttribute('data-theme');
    }
    document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', scheme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', this.themeColors[scheme]);
  }
}
