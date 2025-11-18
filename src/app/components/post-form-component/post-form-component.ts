import { Component, output } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormField, MatLabel} from '@angular/material/form-field';
import { PostDTO } from '../../interface/post-dto';
import { MatInput } from '@angular/material/input';

@Component({
  selector: 'app-post-form-component',
  imports: [MatLabel, MatFormField, MatFormField, MatLabel, ReactiveFormsModule, MatInput],
  templateUrl: './post-form-component.html',
  styleUrl: './post-form-component.css'
})
export class PostFormComponent {
  readonly formulaire = new FormGroup({
    userid: new FormControl<number>(1, Validators.required),
    id: new FormControl<number>(1, Validators.required),
    title: new FormControl<string>('empty title', Validators.required),
    body: new FormControl<string>('empty body', Validators.required)
  })
  post = output<PostDTO>();

  addPost(event: Event) {
    event.preventDefault() //Empeche le reload de la page
        const form = event.target as HTMLFormElement
        const formData = new FormData(form)
        //console.log(`${JSON.stringify(formData.get('Nom'))}`)
        if (this.formulaire.invalid) {
          console.log("Form invalide")
        }
        else {
          const date = this.formulaire.get(['subscribed'])?.value
          const newDate = new Date(date)
          const post1: PostDTO = {
            userid: this.formulaire.get(['userid'])?.value,
            id: this.formulaire.get(['id'])?.value,
            title: this.formulaire.get(['title'])?.value,
            body: this.formulaire.get(['body'])?.value,
          }
          console.log("emitting ", post1)
          this.post.emit(post1);
        }
        
      }
}
