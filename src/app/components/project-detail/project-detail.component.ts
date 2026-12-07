import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { ProjectsService } from '../../services/projects.service';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss'
})
export class ProjectDetailComponent {
  private readonly projectsService = inject(ProjectsService);
  private readonly lightbox = viewChild<ElementRef<HTMLDialogElement>>('lightbox');

  // Reacts to param changes, so Previous/Next links work while this component stays mounted.
  private readonly id = toSignal(inject(ActivatedRoute).paramMap.pipe(map(p => p.get('id') ?? '')), {
    initialValue: ''
  });

  readonly project = computed(() => this.projectsService.getById(this.id()));
  readonly index = signal(0);

  readonly neighbours = computed(() => {
    const list = this.projectsService.projects;
    const i = list.findIndex(p => p.id === this.id());
    return {
      prev: i > 0 ? list[i - 1] : undefined,
      next: i >= 0 && i < list.length - 1 ? list[i + 1] : undefined
    };
  });

  /** Browsers without <dialog closedby> (e.g. Safari) need a manual click-outside close. */
  private readonly needsLightDismissFallback =
    typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype);
  private pressedOutside = false;

  open(i: number): void {
    this.index.set(i);
    const dialog = this.lightbox()?.nativeElement;
    if (dialog && !dialog.open) dialog.showModal();
  }

  close(): void {
    this.lightbox()?.nativeElement.close();
  }

  step(delta: number): void {
    const total = this.project()?.screenshots.length ?? 0;
    if (!total) return;
    this.index.update(i => (i + delta + total) % total);
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.step(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.step(1);
    }
  }

  onPointerDown(event: PointerEvent): void {
    if (this.needsLightDismissFallback) this.pressedOutside = this.isOutside(event);
  }

  onPointerUp(event: PointerEvent): void {
    if (this.needsLightDismissFallback && this.pressedOutside && this.isOutside(event)) this.close();
    this.pressedOutside = false;
  }

  // Test the pointer position rather than event.target: the dialog is also the target for its own padding.
  private isOutside(event: PointerEvent): boolean {
    const dialog = this.lightbox()?.nativeElement;
    if (!dialog) return false;
    const r = dialog.getBoundingClientRect();
    return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
  }
}
