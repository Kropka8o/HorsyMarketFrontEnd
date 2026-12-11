import {Component, inject, signal} from '@angular/core';
import {Card} from "../card/card";
import {RouterModule, RouterOutlet} from "@angular/router";
import {HttpClient} from '@angular/common/http';
import {PostType} from '../../types/PostType';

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

  posts = signal<PostType[]>([]);

  constructor() {
    this.http.get<PostType[]>('http://localhost:8080/api/posts').subscribe((data) => {
      this.posts.set(data);
    });
  }
}
