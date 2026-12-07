import { Component, DestroyRef, HostListener, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { ThemeService } from '../../services/theme.service';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  readonly theme = inject(ThemeService);
  private readonly scroll = inject(ScrollService);
  private readonly router = inject(Router);

  readonly menuOpen = signal(false);
  /** Section currently in view; drives the highlighted link and aria-current. */
  readonly active = signal<string | null>(null);

  readonly navItems = [
    { id: 'about',      label: 'About' },
    { id: 'skills',     label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects',   label: 'Projects' },
    { id: 'contact',    label: 'Contact' }
  ];

  private observer?: IntersectionObserver;

  constructor() {
    const sub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(() => {
        this.menuOpen.set(false);
        // Sections render after navigation completes.
        setTimeout(() => this.observeSections());
      });

    inject(DestroyRef).onDestroy(() => {
      sub.unsubscribe();
      this.observer?.disconnect();
    });
  }

  go(event: Event, id: string): void {
    this.menuOpen.set(false);
    this.scroll.goTo(id, event);
  }

  @HostListener('document:keydown.escape')
  closeMenu(): void {
    this.menuOpen.set(false);
  }

  /** Scrollspy: mark the section crossing the middle of the viewport as current. */
  private observeSections(): void {
    this.observer?.disconnect();
    this.active.set(null);

    const sections = ['home', ...this.navItems.map(item => item.id)]
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;

    this.observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          // The hero has no nav link, so nothing is highlighted while it is in view.
          if (entry.isIntersecting) this.active.set(entry.target.id === 'home' ? null : entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach(section => this.observer!.observe(section));
  }
}
