import { Component, WritableSignal, signal, effect } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css'
})
export class Counter {
    count: WritableSignal<number> = signal<number>(0)
    username = signal('Alice');
    a = effect(() => {
      console.log('Utilisateur courant : ', this.username())
    })

    increment() {
      this.count.update(c=>c+1);
    }
    reset() {
      this.count.set(0)
    }
    increment5() {
      this.count.update(c=>c+5);
    }
    decrement() {
      this.count.update(c=>c-1);
    }
    changeUsername() {
      this.username.update(c => 'Bob')
    }
}
