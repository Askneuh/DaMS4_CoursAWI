import { Injectable, inject, signal } from '@angular/core';
import { Posts } from '../interface/posts';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PostStore {
  private readonly http = inject(HttpClient)
  private readonly base = 'https://jsonplaceholder.typicode.com/posts'
  private readonly _posts = signal<Posts[]>([])
  readonly posts = this._posts.asReadonly()
  loadAll() : void {
    this.http.get<Posts[]>(this.base).subscribe(data => this._posts.set(data))
  }
  add(dto: Posts) {
    this.http.post<Posts>(this.base, dto).subscribe(newPost => {
      this._posts.update(list => [newPost, ...list])
    })
  }
}
