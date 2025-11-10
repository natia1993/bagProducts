import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CartService } from '../../../app/servisec/cart.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SharedService } from '../../../app/servisec/search.service';

@Component({
  selector: 'app-add-cart',
  imports:[CommonModule, RouterLink],
  standalone:true,
  templateUrl: './add-cart.component.html',
  styleUrls: ['./add-cart.component.scss']
})
export class AddCartComponent {
  constructor(private cartService: CartService) {}
  show:boolean=false;
  showData:boolean=false;

  
  @Input() isAdded: boolean = true;
  @Output() isAddedChange = new EventEmitter<boolean>();

  quantity:number = 1;

  get cartItems() {
    return this.cartService.getCart();
  }
   showBag=inject(SharedService)
    get hideBag(): boolean {
    return !this.showBag.isBag;
  }

  increaseQuantity(item: any) {
    this.cartService.updateProductQuantityCart(item.id, item.quantity2 + 1);
    this.quantity = item.quantity2;
  }

  decreaseQuantity(item: any) {
    if (item.quantity2 > 1) {
      this.cartService.updateProductQuantityCart(item.id, item.quantity2 - 1);
      this.quantity = item.quantity2;
    }
  }

  getTotalQuantity() {
    return this.cartService.getTotalQuantity();
  }

  getTotalPrice() {
    return this.cartService.getTotalPrice();
  }

  isShow() {
    this.isAdded = !this.isAdded;
   
    // this.cartService.currentShow.subscribe((show) => {
    //   this.show = show; 
    //   this.show=false
    //  }
    //  ) // ცვლადის მიღება სერვისიდან
    // console.log(this.show)
    this.isAddedChange.emit(this.isAdded);  // Emit the updated value to parent
  }
  deleteProduct(itemId: number){
    this.cartService.removeFromCart(itemId);
  }
}
