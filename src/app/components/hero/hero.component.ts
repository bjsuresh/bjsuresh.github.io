import { Component, inject } from '@angular/core';
import { PROFILE, SKILL_GROUPS, SOCIAL_LINKS } from '../../data/portfolio.data';
import { ProjectsService } from '../../services/projects.service';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  readonly scroll = inject(ScrollService);
  readonly profile = PROFILE;
  readonly socials = SOCIAL_LINKS;

  readonly stats = [
    { value: PROFILE.yearsExperience, label: 'Years of experience' },
    { value: `${inject(ProjectsService).projects.length}`, label: 'Projects delivered' },
    { value: `${PROFILE.companies}`, label: 'Companies' },
    { value: `${SKILL_GROUPS.reduce((n, g) => n + g.skills.length, 0)}+`, label: 'Technologies & skills' }
  ];
}
