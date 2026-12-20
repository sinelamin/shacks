import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PricesFacade } from '../core/prices.facade';

@Component({
  selector: 'app-prices',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './prices.component.html',
  styleUrl: './prices.component.scss',
})
export class PricesComponent {
  private readonly facade = inject(PricesFacade);
  readonly title = this.facade.title;
  readonly intro = this.facade.intro;
  readonly items = this.facade.items;
  readonly note = this.facade.note;
}
