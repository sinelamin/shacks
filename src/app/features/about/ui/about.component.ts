import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AboutFacade } from '../core/about.facade';
import { PhotoPlaceholderComponent } from '../../../ui-kit/ui/components/photo-placeholder/photo-placeholder.component';

@Component({
  selector: 'app-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PhotoPlaceholderComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  private readonly facade = inject(AboutFacade);
  readonly content = this.facade.content;
}
