import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ButtonVariant } from '../../../data/ui-kit.types';

@Component({
  selector: 'app-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.data-variant]': 'variant()',
  },
  template: `
    <ng-content />
  `,
  styleUrl: './button.component.scss',
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
}
