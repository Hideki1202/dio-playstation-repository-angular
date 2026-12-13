import { Component, signal } from '@angular/core';
import { GameCardComponent, Game } from '../game-card/game-card.component';

@Component({
  selector: 'app-carousel',
  imports: [GameCardComponent],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.css'
})
export class CarouselComponent {
  games: Game[] = [
    { title: 'Battlefield 1', badge: 'DIGITAL', platform: 'DIGITAL | PS4', price: 'R$ 129,99', gradient: 'linear-gradient(160deg, #ff7a1a 0%, #5a2a14 35%, #0e1830 75%)' },
    { title: 'Battlefield 4', badge: 'EXCLUSIVE', platform: 'DISC | PS5', price: 'R$ 269,99', gradient: 'linear-gradient(160deg, #e8edf3 0%, #7d8898 40%, #20252e 85%)' },
    { title: "Assassin's Creed", badge: 'BEST OF YEAR', platform: 'DIGITAL | PS5', price: 'R$ 369,99', gradient: 'linear-gradient(160deg, #5ab4e6 0%, #f0f4f8 45%, #1d2b44 90%)' }
  ];

  start = signal(0);
  visible = 3;

  visibleGames() {
    return this.games.slice(this.start(), this.start() + this.visible);
  }

  next() {
    if (this.start() + this.visible < this.games.length) this.start.update(v => v + 1);
  }

  prev() {
    if (this.start() > 0) this.start.update(v => v - 1);
  }
}
