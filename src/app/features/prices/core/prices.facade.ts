import { Injectable, signal } from '@angular/core';
import {
  PRICES,
  PRICES_INTRO,
  PRICES_NOTE,
  PRICES_TITLE,
  PriceItem,
} from '../data/prices';

@Injectable({ providedIn: 'root' })
export class PricesFacade {
  private readonly _title = signal<string>(PRICES_TITLE);
  private readonly _intro = signal<string>(PRICES_INTRO);
  private readonly _items = signal<readonly PriceItem[]>(PRICES);
  private readonly _note = signal<string>(PRICES_NOTE);

  readonly title = this._title.asReadonly();
  readonly intro = this._intro.asReadonly();
  readonly items = this._items.asReadonly();
  readonly note = this._note.asReadonly();
}
