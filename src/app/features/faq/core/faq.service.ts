import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FaqService {
  private readonly _openIndex = signal<number | null>(0);
  readonly openIndex = this._openIndex.asReadonly();

  toggle(index: number): void {
    this._openIndex.update((current) => (current === index ? null : index));
  }

  isOpen(index: number): boolean {
    return this._openIndex() === index;
  }
}
