import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { WorkItem } from '../data/works';
import { PhotoPlaceholderComponent } from '../../../ui-kit/ui/components/photo-placeholder/photo-placeholder.component';

@Component({
  selector: 'app-work-slide',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PhotoPlaceholderComponent],
  templateUrl: './work-slide.component.html',
  styleUrl: './work-slide.component.scss',
})
export class WorkSlideComponent {
  readonly work = input.required<WorkItem>();
  readonly descriptionOpen = input<boolean>(false);
  readonly toggleDescription = output<void>();
}
