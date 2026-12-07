import { Component, inject } from '@angular/core';
import { PROFILE, SOCIAL_LINKS } from '../../data/portfolio.data';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  readonly scroll = inject(ScrollService);
  readonly profile = PROFILE;
  readonly socials = SOCIAL_LINKS;
  readonly year = new Date().getFullYear();
  readonly links = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];
}
