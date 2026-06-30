import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Required for [(ngModel)]

// Definition of a TypeScript interface representing a Game object
interface Game {
  id: number;
  title: string;
  price: number;
  available: boolean;
}

@Component({
  selector: 'app-game-list',
  standalone: true,
  // We import CommonModule for general utilities, and FormsModule for [(ngModel)]
  imports: [CommonModule, FormsModule],
  templateUrl: './game-list.html',
  styleUrl: './game-list.css'
})
export class GameList {
  // Component state properties
  newGameTitle: string = '';
  newGamePrice: number = 0;

  games: Game[] = [
    { id: 1, title: 'Half-Life 3', price: 29.99, available: true },
    { id: 2, title: 'Cyberpunk 2077', price: 49.99, available: false },
    { id: 3, title: 'Portal 3', price: 19.99, available: true }
  ];

  // Method to handle adding a game to the array list
  addGame(): void {
    if (this.newGameTitle.trim() === '') return;

    const newGame: Game = {
      id: this.games.length + 1,
      title: this.newGameTitle,
      price: this.newGamePrice,
      available: true
    };

    this.games.push(newGame);
    // Reset input form boxes
    this.newGameTitle = '';
    this.newGamePrice = 0;
  }

  // Method to toggle availability of a game
  toggleAvailability(game: Game): void {
    game.available = !game.available;
  }
}
