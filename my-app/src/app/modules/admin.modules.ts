import { NgModule } from "@angular/core";
import { Routes , RouterModule} from "@angular/router";
import { AdimLoginComponent } from "../login/adim-login/adim-login.component";
import { RegisterComponent } from "../login/register/register.component";
import { AdminComponent } from "../admin/admin.component";
import { ResgisterStaffComponent } from "../resgister-staff/resgister-staff.component";
import { AboutComponent } from "../about/about.component";
import { SoldItemsAdminComponent } from "../sold-items-admin/sold-items-admin.component";
import { CommonModule } from "@angular/common";
import { authGuard } from "../service/auth.guard";
import { AddItemsComponent } from "../add-items/add-items.component";
import { UpperPipe } from "../pipe/upper.pipe";
import { HTTP_INTERCEPTORS,HttpClientModule} from "@angular/common/http";


const routes:Routes=[
    {path:'',component:AdimLoginComponent},
    {path:'admin',component:AdminComponent,canActivate:[authGuard]},
    {path:'register',component:RegisterComponent},
    {path:'register-staff',component:ResgisterStaffComponent,canActivate:[authGuard]},
    {path:'about',component:AboutComponent,canActivate:[authGuard]},
    {path:'soldItemAdmin',component:SoldItemsAdminComponent,canActivate:[authGuard]},
    {path:'addItems',component:AddItemsComponent,canActivate:[authGuard]},
];

@NgModule({
    imports:[
        CommonModule,
        RouterModule.forChild(routes),
        AdminComponent,
        RegisterComponent,
        ResgisterStaffComponent,
        AboutComponent,
        SoldItemsAdminComponent,
        HttpClientModule
    ]
})


export class AdminModule{}
