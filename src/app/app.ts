import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  signal,
} from '@angular/core';
import { HeaderComponent } from './features/header/ui/header.component';
import { HeroComponent } from './features/hero/ui/hero.component';
import { AboutComponent } from './features/about/ui/about.component';
import { WorksComponent } from './features/works/ui/works.component';
import { ProcessComponent } from './features/process/ui/process.component';
import { PricesComponent } from './features/prices/ui/prices.component';
import { FaqComponent } from './features/faq/ui/faq.component';
import { ContactComponent } from './features/contact/ui/contact.component';
import { FooterComponent } from './features/footer/ui/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    WorksComponent,
    ProcessComponent,
    PricesComponent,
    FaqComponent,
    ContactComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly showTop = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.showTop.set(window.scrollY > 600);
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
