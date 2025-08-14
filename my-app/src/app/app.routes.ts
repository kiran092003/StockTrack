import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { NonFoundComponent } from './non-found/non-found.component';

export const routes: Routes = [
    {path:'',component:LoginComponent},
    {path:'adminlogin',loadChildren:()=>import('./modules/admin.modules').then(m=>m.AdminModule),data:{role:'admin'}},
    {path:'stafflogin',loadChildren:()=>import('./modules/staff.modules').then(m=>m.StaffModule),data:{role:'staff'}},
    {path:'**',component:NonFoundComponent}
];
