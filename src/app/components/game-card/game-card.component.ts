import { Component, input } from '@angular/core';

export interface Game {
  title: string;
  badge: string;
  platform: string;
  price: string;
  gradient: string;
}

@Component({
  selector: 'app-game-card',
  templateUrl: './game-card.component.html',
  styleUrl: './game-card.component.css'
})
export class GameCardComponent {
  game = input.required<Game>();
}
