import { CommonModule, NgClass } from '@angular/common';
import { AfterViewInit, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../app/servisec/cart.service';
import { SharedService } from '../../app/servisec/search.service';
interface GiftCard {
  id: number;
  imgBag:string;
  price: number;
  recipientEmail?: string;
  recipientName?: string;
  deliveryDate?: string;
  message?: string;
}
@Component({
  selector: 'app-card',
  imports: [NgClass, CommonModule, FormsModule],
  standalone:true,
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})

export class CardComponent implements AfterViewInit{
   recipientEmail: string = '';
   boxlist:number[]=[25, 50, 100, 150, 200]
   selectedIndex: number | null = null;
   quantity:number=1;
   isClicked:boolean=false
   cifri:number=25
 showBag=inject(SharedService)
    get hideBag(): boolean {
    return !this.showBag.isBag;
  }
  
    invalid=false
   card=inject(CartService)
   giftCardList:GiftCard[]=this.card.giftCards
  recipientName: any;
  deliveryDate: any;
  message: any;
   onSubmit(form: any) {
     
    if (form.invalid) {
      // if form is invalid, show a message or handle accordingly
      console.log("Form is invalid. Please fill all required fields.");
    } else {
      console.log("Form is valid. Proceeding with submission.");
      // handle form submission logic here
    }
  }
  addToCart(): void {
  if (this.selectedIndex !== null) {
    const selectedGiftCard = this.giftCardList[this.selectedIndex];
    const giftCardDetails = {
      ...selectedGiftCard,
      quantity: this.quantity,
      recipientEmail: this.isClicked ? this.recipientEmail : '',
      recipientName: this.isClicked ? this.recipientName : '',
      deliveryDate: this.isClicked ? this.deliveryDate : '',
      message: this.isClicked ? this.message : ''
    };
    // console.log(giftCardDetails)
    // გადაცემა სერვისს
    this.card.addToCart("", this.quantity, this.quantity, giftCardDetails );
    console.log(this.card)
  }
}

  ngAfterViewInit() {
    // გვერდის თავზე ასქროლვა
    window.scrollTo({
      top: 0,
      behavior: 'smooth'  // ნაზი ასქროლვა
    });
  }
   clickItem(index:number):void{
    this.cifri=this.giftCardList[index].price
     this.selectedIndex = index;
    }
    increaseQuantity(){
      this.quantity++
    }
    decreaseQuantity(){
    if(this.quantity>0){
         this.quantity--;
    }
  }
    

    
     isClickedInput(){
      this.isClicked=true;
    }
    forMyself(){
      
         this.isClicked=false;
   
     
    }
  
  }
