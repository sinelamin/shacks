import { Injectable, signal } from '@angular/core';
import { ABOUT_CONTENT, AboutContent } from '../data/about';

@Injectable({ providedIn: 'root' })
export class AboutFacade {
  private readonly _content = signal<AboutContent>(ABOUT_CONTENT);
  readonly content = this._content.asReadonly();
}
