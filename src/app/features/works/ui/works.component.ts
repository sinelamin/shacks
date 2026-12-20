import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { WorksFacade } from '../core/works.facade';
import { WorkSlideComponent } from './work-slide.component';

@Component({
  selector: 'app-works',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [WorkSlideComponent],
  templateUrl: './works.component.html',
  styleUrl: './works.component.scss',
  host: {
    '(keydown)': 'onKeydown($event)',
  },
})
export class WorksComponent {
  private readonly facade = inject(WorksFacade);
  private readonly viewport = viewChild<ElementRef<HTMLElement>>('viewport');

  readonly title = this.facade.title;
  readonly subtitle = this.facade.subtitle;
  readonly items = this.facade.items;
  readonly currentIndex = this.facade.currentIndex;
  readonly currentWork = this.facade.currentWork;
  readonly isDescriptionOpen = this.facade.isDescriptionOpen;

  private touchStartX: number | null = null;

  next(): void {
    this.facade.next();
  }

  prev(): void {
    this.facade.prev();
  }

  goTo(index: number): void {
    this.facade.goTo(index);
  }

  toggleDescription(): void {
    this.facade.toggleDescription();
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.next();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.prev();
    }
  }

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.touches[0]?.clientX ?? null;
  }

  onTouchEnd(event: TouchEvent): void {
    if (this.touchStartX === null) {
      return;
    }
    const endX = event.changedTouches[0]?.clientX ?? this.touchStartX;
    const delta = endX - this.touchStartX;
    this.touchStartX = null;

    if (Math.abs(delta) < 40) {
      return;
    }
    if (delta < 0) {
      this.next();
    } else {
      this.prev();
    }
  }

  focusViewport(): void {
    this.viewport()?.nativeElement.focus();
  }
}
