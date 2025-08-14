import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-staff-header',
  imports: [RouterLink],
  templateUrl: './staff-header.component.html',
  styleUrl: './staff-header.component.css'
})
export class StaffHeaderComponent {
  constructor(private router:Router){}

  onLogout(){
    this.router.navigate(['/']);
    localStorage.removeItem('authToken');
    localStorage.removeItem('Id');
  }

}
