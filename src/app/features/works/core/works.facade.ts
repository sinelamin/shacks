import { Injectable, signal } from '@angular/core';
import { WORKS, WORKS_TITLE, WorkItem } from '../data/works';

@Injectable({ providedIn: 'root' })
export class WorksFacade {
  private readonly _title = signal<string>(WORKS_TITLE);
  private readonly _items = signal<readonly WorkItem[]>(WORKS);

  readonly title = this._title.asReadonly();
  readonly items = this._items.asReadonly();
}
