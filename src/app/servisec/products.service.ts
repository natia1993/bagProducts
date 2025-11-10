// products.service.ts
import { Injectable } from "@angular/core";


@Injectable({
  providedIn: 'root'
})
export class ProductsService {


  private products = [
  { id: 1, imgBag: 'assets/images/1.1.avif', imgCover: 'assets/images/1.avif', discountPrice: false, quantity: 1, color: 'green' },
  { id: 2, imgBag: 'assets/images/2.2.avif', imgCover: 'assets/images/2.avif', discountPrice: false, quantity: 1, color: 'pink' },
  { id: 3, imgBag: 'assets/images/3.3.avif', imgCover: 'assets/images/3.avif', discountPrice: false, quantity: 1, color: 'lightgreen' },
  { id: 4, imgBag: 'assets/images/4.4.avif', imgCover: 'assets/images/4.avif', discountPrice: false, quantity: 1, color: 'blue' },
  { id: 5, imgBag: 'assets/images/5.5.avif', imgCover: 'assets/images/5.avif', discountPrice: true, quantity: 1, color: 'black' },
  { id: 6, imgBag: 'assets/images/6.6.avif', imgCover: 'assets/images/6.avif', discountPrice: false, quantity: 1, color: 'blue' },
  { id: 7, imgBag: 'assets/images/7.7.avif', imgCover: 'assets/images/7.avif', discountPrice: false, quantity: 1, color: 'orange' },
  { id: 8, imgBag: 'assets/images/8.8.avif', imgCover: 'assets/images/8.avif', discountPrice: false, quantity: 1, color: 'white' },
  { id: 9, imgBag: 'assets/images/9.9.avif', imgCover: 'assets/images/9.avif', discountPrice: false, quantity: 1, color: 'yellow' },
  { id: 10, imgBag: 'assets/images/10.10.avif', imgCover: 'assets/images/10.avif', discountPrice: false, quantity: 1, color: 'orange' },
  { id: 11, imgBag: 'assets/images/11.11.avif', imgCover: 'assets/images/11.avif', discountPrice: false, quantity: 1, color: 'white' },
  { id: 12, imgBag: 'assets/images/12.12.avif', imgCover: 'assets/images/12.avif', discountPrice: false, quantity: 1, color: 'pink' },
];


  getProducts() {
     return this.products;
  }

  getProductById(id: number) {
    return this.products.find(product => product.id === id);
  }

  // რაოდენობის განახლება
  updateProductQuantity(id: number, quantity: number) {
    const product = this.getProductById(id);
    if (product) {
      product.quantity = quantity;
    }
  }
}
