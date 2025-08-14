import { NgModule } from "@angular/core";
import { Routes , RouterModule} from "@angular/router";
import { CommonModule } from "@angular/common";
import { StaffLoginComponent } from "../login/staff-login/staff-login.component";
import { StaffComponent } from "../staff/staff.component";
import { SoldItemsStaffComponent } from "../sold-items-staff/sold-items-staff.component";
import { authGuard } from "../service/auth.guard";


const routes:Routes=[
    {path:'',component:StaffLoginComponent},
    {path:'staff',component:StaffComponent,canActivate:[authGuard]},
    {path:'staffSoldItems',component:SoldItemsStaffComponent,canActivate:[authGuard]}
]

@NgModule({
    imports:[
        CommonModule,
        RouterModule.forChild(routes),
        StaffComponent,
        SoldItemsStaffComponent
    ]
})


export class StaffModule{}