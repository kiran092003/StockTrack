import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private usersSubject = new BehaviorSubject<{
    id: string;
    username: string;
    password: string;
    age: number;
    state: string;
    gender: string;
    married: boolean;
  }[]>([]);

  private user=new BehaviorSubject<{
    id: string;
    username: string;
    password: string;
    age: number;
    state: string;
    gender: string;
    married: boolean;
  }|undefined>(undefined);

  public users$ = this.usersSubject.asObservable();

  public user$=this.user.asObservable();

  constructor() { }

  setUsers(users: {
    id: string;
    username: string;
    password: string;
    age: number;
    state: string;
    gender: string;
    married: boolean;
  }[]) {
    this.usersSubject.next(users);
  }

  setUser(user: {
    id: string;
    username: string;
    password: string;
    age: number;
    state: string;
    gender: string;
    married: boolean;
  }){
    this.user.next(user);
  }

  getUser(){
    return this.user.getValue();
  }

  getUsers() {
    return this.usersSubject.getValue();
  }
}