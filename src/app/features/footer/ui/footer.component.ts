import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  FOOTER_PRIVACY_HREF,
  FOOTER_PRIVACY_LABEL,
  FOOTER_TEXT,
} from '../data/footer';
import { MENU_ITEMS } from '../../header/data/menu';
import { PHONE, PHONE_HREF } from '../../contact/data/contacts';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly text = FOOTER_TEXT;
  readonly items = MENU_ITEMS;
  readonly phone = PHONE;
  readonly phoneHref = PHONE_HREF;
  readonly privacyLabel = FOOTER_PRIVACY_LABEL;
  readonly privacyHref = FOOTER_PRIVACY_HREF;
}
