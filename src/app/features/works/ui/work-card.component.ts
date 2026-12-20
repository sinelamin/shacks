import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { WorkItem } from '../data/works';
import { PhotoPlaceholderComponent } from '../../../ui-kit/ui/components/photo-placeholder/photo-placeholder.component';

@Component({
  selector: 'app-work-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PhotoPlaceholderComponent],
  templateUrl: './work-card.component.html',
  styleUrl: './work-card.component.scss',
})
export class WorkCardComponent {
  readonly work = input.required<WorkItem>();
}
