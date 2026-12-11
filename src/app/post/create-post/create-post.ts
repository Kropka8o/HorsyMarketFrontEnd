import {Component, inject} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {HttpClient} from '@angular/common/http';
import {CreatePostType} from '../../../types/CreatePostType';

@Component({
  imports: [
    ReactiveFormsModule
  ],
  providers: [HttpClient],
  selector: 'app-create-post',
  styleUrl: './create-post.css',
  templateUrl: './create-post.html',
})
export class CreatePost {

  http = inject(HttpClient);

  readonly postForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    father: new FormControl('', [Validators.required, Validators.minLength(3)]),
    mother: new FormControl('', [Validators.required, Validators.minLength(3)]),
    gender: new FormControl('', [Validators.required]),
    birthday: new FormControl('', [Validators.required]),
    minimumBid: new FormControl(0, [Validators.required, Validators.min(0)]),
    closingTime: new FormControl('', [Validators.required]),
    photoUrl: new FormControl('', [Validators.required, Validators.minLength(5)]),
    userId: new FormControl(3, [Validators.required]),
  });

  onSubmit() {
    if (this.postForm.valid) {
      const formData = this.postForm.value;
      const requestDTO: CreatePostType = {
        userId: formData.userId!,
        photoUrl: formData.photoUrl!,
        name: formData.name!,
        father: formData.father!,
        mother: formData.mother!,
        gender: formData.gender!,
        birthday: new Date(formData.birthday!).getTime(),
        minimumBid: formData.minimumBid!,
        closingTime: new Date(formData.closingTime!).getTime()
      }
      console.log('Form submitted:', requestDTO);
      this.http.post('http://localhost:8080/api/posts', requestDTO).subscribe((data) => {
        console.log('PostType created successfully:');
      });
    } else {
      console.log('Form is invalid');
    }
  }
}
