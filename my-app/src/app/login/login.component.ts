import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  
  constructor(private router: Router) { }
  
  selectedOption:string='admin'

    onSelect(event:Event){
      this.selectedOption = (event.target as HTMLInputElement).value;
    }
    onContinue(){
      if(this.selectedOption=='admin'){
        this.router.navigate(['/adminlogin']);
      }
      else{
        this.router.navigate(['/stafflogin']);
      }
    }
}