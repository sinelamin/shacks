import { Injectable, computed, signal } from '@angular/core';
import { WORKS, WORKS_SUBTITLE, WORKS_TITLE, WorkItem } from '../data/works';

@Injectable({ providedIn: 'root' })
export class WorksFacade {
  private readonly _title = signal<string>(WORKS_TITLE);
  private readonly _subtitle = signal<string>(WORKS_SUBTITLE);
  private readonly _items = signal<readonly WorkItem[]>(WORKS);

  private readonly _currentIndex = signal<number>(0);
  private readonly _isDescriptionOpen = signal<boolean>(false);

  readonly title = this._title.asReadonly();
  readonly subtitle = this._subtitle.asReadonly();
  readonly items = this._items.asReadonly();

  readonly currentIndex = this._currentIndex.asReadonly();
  readonly isDescriptionOpen = this._isDescriptionOpen.asReadonly();

  readonly currentWork = computed<WorkItem>(() => {
    const items = this._items();
    return items[this._currentIndex()] ?? items[0];
  });

  readonly count = computed<number>(() => this._items().length);

  next(): void {
    this.goTo(this._currentIndex() + 1);
  }

  prev(): void {
    this.goTo(this._currentIndex() - 1);
  }

  goTo(index: number): void {
    const count = this._items().length;
    if (count === 0) {
      return;
    }
    const normalized = ((index % count) + count) % count;
    if (normalized === this._currentIndex()) {
      return;
    }
    this._currentIndex.set(normalized);
    this._isDescriptionOpen.set(false);
  }

  toggleDescription(): void {
    this._isDescriptionOpen.update((open) => !open);
  }
}
