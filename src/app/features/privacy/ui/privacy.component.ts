import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  PRIVACY_INN,
  PRIVACY_OPERATOR,
  PRIVACY_SECTIONS,
  PRIVACY_TITLE,
  PRIVACY_UPDATED,
} from '../data/privacy';

@Component({
  selector: 'app-privacy',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './privacy.component.html',
  styleUrl: './privacy.component.scss',
})
export class PrivacyComponent {
  readonly title = PRIVACY_TITLE;
  readonly sections = PRIVACY_SECTIONS;
  readonly operator = PRIVACY_OPERATOR;
  readonly inn = PRIVACY_INN;
  readonly updated = PRIVACY_UPDATED;
}
