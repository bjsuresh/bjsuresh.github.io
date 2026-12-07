import { Component, signal } from '@angular/core';
import { PROFILE, SOCIAL_LINKS } from '../../data/portfolio.data';

interface Channel { icon: string; label: string; value: string; href?: string; external?: boolean; }

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  readonly profile = PROFILE;
  readonly copied = signal(false);
  private resetTimer?: ReturnType<typeof setTimeout>;

  readonly channels: Channel[] = [
    { icon: 'fa-solid fa-envelope', label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { icon: 'fa-solid fa-phone', label: 'Phone', value: PROFILE.phone, href: PROFILE.phoneHref },
    ...SOCIAL_LINKS.filter(s => s.href.startsWith('http')).map(s => ({
      icon: s.icon, label: s.label, value: s.handle, href: s.href, external: true
    })),
    { icon: 'fa-solid fa-location-dot', label: 'Location', value: PROFILE.location }
  ];

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      this.copied.set(true);
      clearTimeout(this.resetTimer);
      this.resetTimer = setTimeout(() => this.copied.set(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }
}
