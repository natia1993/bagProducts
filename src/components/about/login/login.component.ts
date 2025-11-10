import { Component, inject } from '@angular/core';
import { LoginService } from '../../../app/servisec/login.service';
import {  FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  loggIn=inject(LoginService)
   router = inject(Router);
  closeLogin(){
    this.loggIn.isLogged=false
  }
  email1: string = ''; 
  password1: string = '';

   onSubmit(form: NgForm) {
    
    if (form.valid) {
      // Logic for successful login
      if (this.email1 === "user@yahoo.com" && this.password1 === "123456") {
        this.loggIn.isLogged = false; // Set login status to true
        this.router.navigate(['/shop']);
      } else {
             
        alert("Invalid Email or Password");
  
      }
    } else {
      alert("Please fill out the form correctly");
    }
  }
}
