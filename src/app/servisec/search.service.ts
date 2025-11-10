// import { Injectable } from '@angular/core';
// import { BehaviorSubject } from 'rxjs';

// @Injectable({
//   providedIn: 'root',
// })
// export class SharedService {
//   // BehaviorSubject, რომელიც დაელოდება მნიშვნელობის ცვლილებას
//   private isAddedSource = new BehaviorSubject<boolean>(false);  // Default value
//   public isAdded$ = this.isAddedSource.asObservable();  // Observable, რომელსაც სხვა კომპონენტები გაინტერესებთ

//   constructor() {}

//   // Update method to change the isAdded value
//   updateIsAdded(isAdded: boolean) {
//     this.isAddedSource.next(isAdded);  // Notify subscribers about the change
//   }

//   // You can also directly get the current value of isAdded (for direct access)
//   getCurrentIsAdded() {
//     return this.isAddedSource.value;  // Return the current value of isAdded
//   }
// }
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SharedService {
  public isBag: boolean = false;

  // Methode to change the isBag value
  showBag() {
    this.isBag = true;
  }

  hideBag() {
    this.isBag = false;
  }
}
