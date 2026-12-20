import { Injectable, signal } from '@angular/core';
import { HERO_CONTENT, HeroContent } from '../data/hero';

@Injectable({ providedIn: 'root' })
export class HeroFacade {
  private readonly _content = signal<HeroContent>(HERO_CONTENT);
  readonly content = this._content.asReadonly();
}
