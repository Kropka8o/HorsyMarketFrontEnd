import {Component, inject, signal} from '@angular/core';
import {RouterModule, RouterOutlet} from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}

