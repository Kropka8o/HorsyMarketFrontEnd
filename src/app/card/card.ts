import {Component, input} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Post} from '../../types/Post';

@Component({
  imports: [],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  post = input.required<Post>()
}
