import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeroComponent } from '../../hero/ui/hero.component';
import { AboutComponent } from '../../about/ui/about.component';
import { WorksComponent } from '../../works/ui/works.component';
import { ProcessComponent } from '../../process/ui/process.component';
import { PricesComponent } from '../../prices/ui/prices.component';
import { FaqComponent } from '../../faq/ui/faq.component';
import { ContactComponent } from '../../contact/ui/contact.component';

@Component({
  selector: 'app-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeroComponent,
    AboutComponent,
    WorksComponent,
    ProcessComponent,
    PricesComponent,
    FaqComponent,
    ContactComponent,
  ],
  template: `
    <app-hero />
    <app-about />
    <app-works />
    <app-process />
    <app-prices />
    <app-faq />
    <app-contact />
  `,
})
export class HomeComponent {}
