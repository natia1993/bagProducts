import { Component, OnInit, Input, Output, EventEmitter, inject, HostListener, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsService } from '../../app/servisec/products.service';
import { CommonModule } from '@angular/common';
import { AddCartComponent } from './add-cart/add-cart.component';
import { CartService } from '../../app/servisec/cart.service';
import { SharedService } from '../../app/servisec/search.service';

@Component({
  selector: 'app-products-details',
  imports: [CommonModule, AddCartComponent],
  templateUrl: './products-details.component.html',
  styleUrls: ['./products-details.component.scss']
})
export class ProductsDetailsComponent implements OnInit {
  productId: number | null = null;
  product: any;
  show: boolean = false;
  isAdded: boolean = false;
  quantity: number = 1;

   showBag=inject(SharedService)
    get hideBag(): boolean {
    return !this.showBag.isBag;
  }

  constructor(
     private route: ActivatedRoute,
    private productService: ProductsService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.productId = +this.route.snapshot.paramMap.get('id')!;
    this.product = this.productService.getProductById(this.productId);
   this.router.events.subscribe(() => {
      if (this.router.url.includes('/product')) {
        // მხოლოდ მაშინ, როცა isAdded = true (კალათა გახსნილია), დავამატოთ no-scroll
        if (this.isAdded) {
          document.body.classList.add('no-scroll');  // სქროლი გამორთულია
        } else {
          document.body.classList.remove('no-scroll');  // სქროლი ჩართულია
        }
      } else {
        document.body.classList.remove('no-scroll');  // სხვა გვერდებზე no-scroll იხსნება
      }
    });
  }  
  @ViewChild(AddCartComponent, { read: ElementRef }) cartRef!: ElementRef;
 @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    if (this.isAdded && this.cartRef && !this.cartRef.nativeElement.contains(event.target)) {
      this.isAdded = false;  // კალათა დაიხუროს
    }
  }

  toggleShow(): void {
    this.show = !this.show;
  }

  increaseQuantity() {
    this.setQuantity(this.quantity + 1);
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.setQuantity(this.quantity - 1);
    }
  }

  setQuantity(value: number): void {
    this.quantity = value;
    if (this.product) {
      this.cartService.updateProductQuantity(this.product.id, value);
    }
  }

  addToCart() {
    this.isAdded = !this.isAdded;  // კალათაში პროდუქტის მდგომარეობის გადაყვანა
    const bodyElement = document.body;

    if (this.isAdded) {
      this.cartService.addToCart(this.product, this.quantity, this.quantity, "");

    //   // მხოლოდ `product:id` გვერდზე, როცა isAdded = true (კალათა გახსნილია), დავამატოთ no-scroll
    //   if (this.router.url.includes('/product')) {
    //     bodyElement.classList.add('no-scroll');  // სქროლი გამორთულია
    //   }
    // } else {
    //   bodyElement.classList.remove('no-scroll');  // სქროლის დაბრუნება
    }
  }
  //   ngOnDestroy() {
  //   // როცა გვერდი შეიცვლება, `isAdded` იქნება false
  //   this.isAdded = false;
  //   document.body.classList.remove('no-scroll');
  // }
}

