import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  inject,
  signal,
} from '@angular/core';
import { MenuService } from '../core/menu.service';
import { MENU_ITEMS } from '../data/menu';
import { PHONE, PHONE_HREF, VK_LINK } from '../../contact/data/contacts';
import { ButtonComponent } from '../../../ui-kit/ui/components/button/button.component';

@Component({
  selector: 'app-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ButtonComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  private readonly menu = inject(MenuService);

  readonly items = MENU_ITEMS;
  readonly phone = PHONE;
  readonly phoneHref = PHONE_HREF;
  readonly vkLink = VK_LINK;
  readonly open = this.menu.open;
  readonly scrolled = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 8);
  }

  toggle(): void {
    this.menu.toggle();
  }

  close(): void {
    this.menu.close();
  }
}
