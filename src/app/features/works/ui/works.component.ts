import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { WorksFacade } from '../core/works.facade';
import { WorkCardComponent } from './work-card.component';

@Component({
  selector: 'app-works',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [WorkCardComponent],
  templateUrl: './works.component.html',
  styleUrl: './works.component.scss',
})
export class WorksComponent {
  private readonly facade = inject(WorksFacade);
  readonly title = this.facade.title;
  readonly items = this.facade.items;
}
