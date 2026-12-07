import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectsService } from '../../services/projects.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  private readonly projects = inject(ProjectsService).projects;

  readonly active = signal('All');

  readonly filters = computed(() => {
    const counts = new Map<string, number>();
    for (const p of this.projects) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    return [
      { label: 'All', count: this.projects.length },
      ...[...counts].map(([label, count]) => ({ label, count }))
    ];
  });

  readonly visible = computed(() =>
    this.active() === 'All' ? this.projects : this.projects.filter(p => p.category === this.active())
  );
}
