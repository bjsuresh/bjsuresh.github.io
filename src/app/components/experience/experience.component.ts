import { Component } from '@angular/core';
import { EDUCATION, EXPERIENCE, PRINCIPLES, PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  readonly years = PROFILE.yearsExperience;
  readonly jobs = EXPERIENCE;
  readonly education = EDUCATION;
  readonly principles = PRINCIPLES;
}
