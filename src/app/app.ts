import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MyNav } from "./components/my-nav/my-nav";
import { Footer } from "./components/footer/footer";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MyNav, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})


export class App {
  protected readonlytitle = signal('angular-portfolio');
}
