import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PhotoAspect } from '../../../data/ui-kit.types';

@Component({
  selector: 'app-photo-placeholder',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.data-aspect]': 'aspect()',
  },
  templateUrl: './photo-placeholder.component.html',
  styleUrl: './photo-placeholder.component.scss',
})
export class PhotoPlaceholderComponent {
  readonly alt = input.required<string>();
  readonly src = input<string | null | undefined>(null);
  readonly aspect = input<PhotoAspect>('4/3');
  readonly label = input<string | undefined>(undefined);
}
