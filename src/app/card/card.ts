import {Component, input} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {PostType} from '../../types/PostType';

@Component({
  imports: [],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  post = input.required<PostType>()
}
