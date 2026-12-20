import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { HeroFacade } from '../core/hero.facade';
import { ButtonComponent } from '../../../ui-kit/ui/components/button/button.component';
import { PhotoPlaceholderComponent } from '../../../ui-kit/ui/components/photo-placeholder/photo-placeholder.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ButtonComponent, PhotoPlaceholderComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  private readonly facade = inject(HeroFacade);
  readonly content = this.facade.content;
}
