import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { FaqItem } from '../data/faq';

@Component({
  selector: 'app-faq-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './faq-item.component.html',
  styleUrl: './faq-item.component.scss',
})
export class FaqItemComponent {
  readonly item = input.required<FaqItem>();
  readonly index = input.required<number>();
  readonly open = input<boolean>(false);
  readonly toggled = output<number>();
}
