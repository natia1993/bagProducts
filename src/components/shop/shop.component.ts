import { AfterViewChecked, Component, inject, OnInit } from '@angular/core';
import { Product } from './product.model'; // პროდუქტის მოდელის იმპორტი
import { CommonModule } from '@angular/common';
import { ProductsComponent } from '../../app/products/products.component';
import { AboutComponent } from '../about/about.component';
import { filter } from 'rxjs';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { ScrollService } from '../../app/servisec/scroll.service';
import { LoginService } from '../../app/servisec/login.service';

// სერვისის იმპორტი

@Component({
  selector: 'app-shop',

  standalone: true,
  imports: [CommonModule, ProductsComponent, AboutComponent], // HttpClientModule აუცილებელია HttpClient-ის გამოყენებისთვის
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.scss'],
})
export class ShopComponent  {
  products: any = [];
  

  receiveProducts(products: any): void {
    this.products = products;
  } 
   constructor(private router: Router) {}

  
     
  }

