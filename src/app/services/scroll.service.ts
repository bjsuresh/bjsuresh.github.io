import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

/**
 * In-page navigation for the single-page layout.
 * The app uses hash-based routing, so plain `href="#section"` links would be treated as routes;
 * every in-page link goes through here instead.
 */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly router = inject(Router);

  goTo(id: string, event?: Event): void {
    event?.preventDefault();

    const onHome = this.router.url.split('#')[0] === '/';
    if (!onHome) {
      this.router.navigate(['/'], { fragment: id });
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    // Move keyboard focus to the section so the next Tab continues from there.
    target.focus({ preventScroll: true });
  }
}
