import { HttpClient } from '@angular/common/http';
import { Component, inject, WritableSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Posts } from '../../interface/posts';
import { JsonPipe } from '@angular/common';
import { PostFormComponent } from "../post-form-component/post-form-component";
import { PostDTO } from '../../interface/post-dto';
import { Observable } from 'rxjs';
import { PostStore } from '../../services/post-store-service';

@Component({
  selector: 'app-post-list-component',
  imports: [JsonPipe, PostFormComponent],
  templateUrl: './post-list-component.html',
  styleUrl: './post-list-component.css'
})
export class PostListComponent {
  store = inject(PostStore)
  constructor() {
    this.store.loadAll();
  }
  

}

