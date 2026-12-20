import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PHONE, PHONE_HREF, REGION, VK_LINK } from '../data/contacts';
import { ContactFormComponent } from './contact-form.component';
import { ButtonComponent } from '../../../ui-kit/ui/components/button/button.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ContactFormComponent, ButtonComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  readonly region = REGION;
  readonly phone = PHONE;
  readonly phoneHref = PHONE_HREF;
  readonly vkLink = VK_LINK;
}
