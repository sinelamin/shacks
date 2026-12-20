import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FaqService } from '../core/faq.service';
import { FAQ, FAQ_TITLE } from '../data/faq';
import { FaqItemComponent } from './faq-item.component';

@Component({
  selector: 'app-faq',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FaqItemComponent],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss',
})
export class FaqComponent {
  private readonly faq = inject(FaqService);

  readonly title = FAQ_TITLE;
  readonly items = FAQ;
  readonly openIndex = this.faq.openIndex;

  onToggle(index: number): void {
    this.faq.toggle(index);
  }
}
