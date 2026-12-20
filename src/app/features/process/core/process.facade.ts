import { Injectable, signal } from '@angular/core';
import { PROCESS_STEPS, PROCESS_TITLE, ProcessStep } from '../data/process';

@Injectable({ providedIn: 'root' })
export class ProcessFacade {
  private readonly _title = signal<string>(PROCESS_TITLE);
  private readonly _steps = signal<readonly ProcessStep[]>(PROCESS_STEPS);

  readonly title = this._title.asReadonly();
  readonly steps = this._steps.asReadonly();
}
