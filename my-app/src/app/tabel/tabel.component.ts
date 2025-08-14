import { Component,Input, Output,EventEmitter, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import { UpperPipe } from '../pipe/upper.pipe';
import { DataService } from '../service/data.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-tabel',
  imports: [UpperPipe],
  templateUrl: './tabel.component.html',
  styleUrl: './tabel.component.css'
})
export class TabelComponent implements OnInit,OnChanges{

  constructor(private dataService:DataService){}

   users:{
    id: string,
    username:string,
    password:string,
    age:number,
    state:string,
    gender:string,
    married: boolean,
 }[]|undefined;

 unsubuser:Subscription=new Subscription();

 ngOnChanges(changes: SimpleChanges): void {
   this.unsubuser.unsubscribe();
 }

 ngOnInit(): void {
  this.unsubuser=this.dataService.users$.subscribe(user=>{
    this.users=user;
    console.log("tabel",this.users);
    
  })
}



 selectedUser(user:{
  id: string,
  username:string,
  password:string,
  age:number,
  state:string,
  gender:string,
  married: boolean,
 }){
  this.dataService.setUser(user);
 }

 

}
