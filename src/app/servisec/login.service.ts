import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  public login: boolean = false; // private property to store login state

   get isLogged(): boolean {
    return this.login;
  }

  // Setter to set login state
  set isLogged(value: boolean) {
    this.login = value;
  }

  constructor() {}
}
