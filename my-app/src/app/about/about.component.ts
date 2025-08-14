import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-about',
  imports: [HeaderComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  teamMembers = [
    {
      image: 'https://media.istockphoto.com/id/692879918/photo/what-more-can-a-girl-ask-for.jpg?s=612x612&w=0&k=20&c=wpJmrY5Nm_J-EBtOImafaYJpDLQ9vMsoSlwj1AqgPWo=',
      name: 'Cody Harvey',
      position: 'Chief Strategy Officer'
    },
    {
      image: 'https://static.vecteezy.com/system/resources/previews/030/557/451/large_2x/ai-generative-portrait-of-handsome-male-model-fashion-background-banner-with-copy-space-text-commercial-template-free-photo.jpg',
      name: 'John\'s Milga',
      position: 'Chief Executive Officer'
    },
    {
      image: 'https://media.istockphoto.com/id/692879918/photo/what-more-can-a-girl-ask-for.jpg?s=612x612&w=0&k=20&c=wpJmrY5Nm_J-EBtOImafaYJpDLQ9vMsoSlwj1AqgPWo=',
      name: 'Elliot Drake',
      position: 'Chief Marketing Officer'
    }
  ];

  users:string=''

  // ngOnInit(){
  //   this.handelUser(this.users);
  // }
  handelUser(user:string){
    console.log(user);
    this.users=user;
  }
  
}
