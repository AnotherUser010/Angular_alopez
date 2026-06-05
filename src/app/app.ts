import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  student = "Angel Yahir López Figueroa"
  age = 20;
  protected readonly title = signal('alopez');
  zy(){
  alert("Zy");
  }
}
