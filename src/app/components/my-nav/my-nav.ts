
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-my-nav',
  standalone: true,
  imports: [RouterLink, ],
  templateUrl: './my-nav.html',
  styleUrl: './my-nav.css',
})
export class MyNav {}
