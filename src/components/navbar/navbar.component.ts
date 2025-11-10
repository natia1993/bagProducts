import { Component, ElementRef, HostListener, inject, ViewChild } from '@angular/core';
import { Router } from '@angular/router';  // ეს უნდა იყოს
import { RouterModule } from '@angular/router';  // RouterModule აუცილებლად უნდა იყოს კომპონენტში
import { CartService } from '../../app/servisec/cart.service';
import { AddCartComponent } from '../products-details/add-cart/add-cart.component';
import { CommonModule } from '@angular/common';
import { SearchComponent } from '../search/search.component';
import { SharedService } from '../../app/servisec/search.service';
import { LoginService } from '../../app/servisec/login.service';
// import { ScrollService } from '../../app/servisec/scroll.service';

@Component({
  selector: 'app-navbar',
  standalone: true,  // Standalone კომპონენტის გამოყენების შემთხვევაში
  imports: [RouterModule, AddCartComponent,CommonModule, SearchComponent],  // RouterModule უნდა იყოს იმპორტირებული
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
    host: {
    class: 'cartPage'
    }
})
export class NavbarComponent {
   isClose:boolean=false
  show:boolean=false
  constructor(private router: Router) {}
  basket=inject( CartService)
  showBag=inject(SharedService)
    get isBag(): boolean {
    return this.showBag.isBag;
  }
  @ViewChild(AddCartComponent, { read: ElementRef }) cartRef!: ElementRef;

@HostListener('document:click', ['$event'])
onClickOutside(event: Event) {
  // თუ კალათა გახსნილია და დაჭერა მოხდა კომპონენტის გარეთ → დახურე
  if (this.show && this.cartRef && !this.cartRef.nativeElement.contains(event.target)) {
    this.show = false;
    this.isClose = false; // თუ ამას იყენებ დახურვის ანიმაციისთვის
  }
}
  loggService=inject(LoginService)
  //   get log(): boolean {
  //   return this.loggService.login;
  //  }
 clickLog() {
    this.loggService.isLogged = true;  // Set login state to true
    console.log('User logged in:', this.loggService.isLogged); // Log the login state
  }
  
 scrollTo(sectionId: string): void {
  const element = document.getElementById(sectionId);
  if (element) {
    const headerOffset = 200; // Adjust this if you have a fixed header
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}
    getTotalQuantity() {
    return this.basket.getTotalQuantity(); // Access the total quantity of items (quantity2)
  }
  onBasketClick(){
  
       this.show=!this.show
       
       if(this.show==false){
        this.isClose=true
       }else{
        this.isClose=false
       }
    
      console.log(this.show, this.isClose)
    

   
    // this.basket.changeShow(true); // ცვლადის გადაცემა
  
   console.log('Basket visibility toggled:', this.show); 
  }


  // Navigate to Shop section and scroll to 'about-section' after navigation
  navigateToShop(): void {
    this.router.navigate(['/shop']).then(() => {
      setTimeout(() => {
        this.scrollTo('about-section');  // Scroll to the section after navigation
      }, 500);  // Increase timeout if necessary
    });
  }

  // Navigate to Shop section and scroll to 'shopSection'
  navigateUp(): void {
    this.router.navigate(['/shop']).then(() => {
      setTimeout(() => {
        this.scrollTo('shopSection');  // Scroll to the section after navigation
      }, 500);  // Increase timeout if necessary
    });
  }
   navigateFaq(): void {
    this.router.navigate(['/faq']).then(() => {
      setTimeout(() => {
        this.scrollTo('faqSection');  // Scroll to the section after navigation
      }, 500);  // Increase timeout if necessary
    });
  }
    searchBag() {
    this.showBag.showBag(); // Set isBag to true
  }
}


