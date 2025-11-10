import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../components/navbar/navbar.component';
import { FooterComponent } from '../components/footer/footer.component';
import { IconsComponent } from '../components/icons/icons.component';
import { LoginService } from './servisec/login.service';
import { CommonModule } from '@angular/common';
import { LoginComponent } from '../components/about/login/login.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    IconsComponent,
    CommonModule,
    LoginComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('shopProducts');

  constructor(private router: Router) {}
   loggService = inject(LoginService);

  // Getter to access the login state
  get log(): boolean {
    return this.loggService.isLogged;  // Get the login status
  }
}
