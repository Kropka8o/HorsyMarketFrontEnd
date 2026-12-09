import {Component, inject, signal} from '@angular/core';
import {Card} from "../card/card";
import {RouterModule, RouterOutlet} from "@angular/router";
import {HttpClient} from '@angular/common/http';
import {Post} from '../../types/Post';

@Component({
  imports: [RouterOutlet, Card, RouterModule],
  providers: [HttpClient],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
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
