import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProcessFacade } from '../core/process.facade';

@Component({
  selector: 'app-process',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './process.component.html',
  styleUrl: './process.component.scss',
})
export class ProcessComponent {
  private readonly facade = inject(ProcessFacade);
  readonly title = this.facade.title;
  readonly steps = this.facade.steps;
}
