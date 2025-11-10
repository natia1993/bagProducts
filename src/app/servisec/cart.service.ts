import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
interface GiftCard {
  id: number;
  quantity:number;
  imgBag:string;
  price: number;
 isGiftCard:boolean;
  recipientEmail?: string;
  recipientName?: string;
  deliveryDate?: string;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart: any[] = [];
  quantity:number=1
  isAdded:boolean=true;
  isBasket:boolean=false
  isGiftCard:boolean=false;
   giftCards: GiftCard[]=[
    { id: 13, isGiftCard:true, imgBag:"assets/e90a2a_c3de803545f340df9dd4aa88a72e0718~mv2.avif", price:25, quantity:1, recipientEmail:'',  recipientName:'', deliveryDate:'', message:'' },
    { id: 14, isGiftCard:true, imgBag:"assets/e90a2a_c3de803545f340df9dd4aa88a72e0718~mv2.avif",   price:50, quantity:1,  recipientEmail:'',    recipientName:'', deliveryDate:'', message:'' },
    { id: 15, isGiftCard:true,  imgBag:"assets/e90a2a_c3de803545f340df9dd4aa88a72e0718~mv2.avif",  price:100, quantity:1,   recipientEmail:'',  recipientName:'', deliveryDate:'', message:'' },
    { id: 16, isGiftCard:true,  imgBag:"assets/e90a2a_c3de803545f340df9dd4aa88a72e0718~mv2.avif",  price:150,quantity:1,   recipientEmail:'',   recipientName:'', deliveryDate:'', message:'' },
    { id: 17, isGiftCard:true, imgBag:"assets/e90a2a_c3de803545f340df9dd4aa88a72e0718~mv2.avif",  price:200, quantity:1,   recipientEmail:'',  recipientName:'', deliveryDate:'', message:'' },
    
    
 ]
  private showSource = new BehaviorSubject<boolean>(false); // საწყისი მნიშვნელობა false
  currentShow = this.showSource.asObservable();

  changeShow(show: boolean) {
    this.showSource.next(show); // ცვლადის განახლება
  }
  getCart() {
    return this.cart;
  }
   getTotalQuantity() {
    return this.cart.reduce((total, item) => total + item.quantity2, 0);
  }

 getTotalPrice() {
  return this.cart.reduce((total, item) => {
    // თუ ფასდაკლება არის, გამრავლე 14.25-ით, წინააღმდეგ შემთხვევაში 15.00-ით
   
       let price = item.isGiftCard ? item.price : (item.discountPrice ? 14.25 : 15.00);
    return total + (price * item.quantity2); // დაემატოს თითოეული პროდუქტის ფასი
  }, 0);
}


  addToCart(product: any, quantity: number, quantity2:number, giftCardDetails:any,) {//giftCardDetails:any
    
    const existing = this.cart.find(item => item.id === product.id);
    const existing2=this.cart.find(item=>item.id===giftCardDetails.id)
    if (existing) {
      existing.quantity2 += quantity; // თუ უკვე არის, უბრალოდ რაოდენობა დაემატოს
    } 
    else if(existing2){
      existing2.quantity2 += quantity;
    }
    else  {
      this.cart.push({ ...product, quantity, quantity2,...giftCardDetails});
    }
   
  
    console.log(this.cart)
   
  }
 


  updateProductQuantity(productId: number, quantity: number) {
    const existing = this.cart.find(item => item.id === productId);
    if (existing) {
      existing.quantity = quantity; // overwrite
    }
  }
    updateProductQuantityCart(productId: number, quantity2: number) {
    const existing = this.cart.find(item => item.id === productId);
    if (existing) {
      existing.quantity2 = quantity2; // overwrite
    }
  }

  removeFromCart(productId: number) {
    this.cart = this.cart.filter(item => item.id !== productId);
  }
     
}
