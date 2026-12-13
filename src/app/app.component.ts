import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { CarouselComponent } from './components/carousel/carousel.component';

@Component({
  selector: 'app-root',
  imports: [NavbarComponent, CarouselComponent],
  template: `
    <app-navbar />
    <main class="page">
      <app-carousel />
    </main>
  `,
  styles: [`
    .page {
      min-height: calc(100vh - 52px);
      background: #1212b8;
      font-family: "Segoe UI", Arial, Helvetica, sans-serif;
    }
  `]
})
export class AppComponent {}
