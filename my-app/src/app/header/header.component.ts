import { Component, Input, Output ,EventEmitter} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  constructor(private router:Router){}

  onLogout(){
    this.router.navigate(['/']);
    localStorage.removeItem('authToken');
    localStorage.removeItem('Id');
  }


}
