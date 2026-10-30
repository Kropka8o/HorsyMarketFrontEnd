import {Component, inject, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Card} from './card/card';
import {HttpClient} from '@angular/common/http';
import {Post} from '../types/Post';

@Component({
  imports: [RouterOutlet, Card],
  providers: [HttpClient],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('HorsyMarketFrontEnd');

  http = inject(HttpClient);

  posts = signal<Post[]>([]);

  constructor() {
    console.log("test")
    this.http.get<Post[]>('http://localhost:8080/api/posts').subscribe((data) => {
      this.posts.set(data);
      console.log(data);
      console.log("test2")
    });
  }
}

