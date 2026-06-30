import { Component } from '@angular/core';
import { GameList } from './components/game-list/game-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GameList], // Import custom component
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'gamekey-store';
}
