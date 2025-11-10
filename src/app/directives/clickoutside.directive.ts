// import { Directive, ElementRef, EventEmitter, HostListener, Output } from '@angular/core';

// @Directive({
//   selector: '[appClickoutside]'
// })
// export class ClickoutsideDirective {

//    @Output() clickOutside = new EventEmitter<void>();

//   constructor(private el: ElementRef) {}

//   @HostListener('document:click', ['$event'])
//   onClick(event: MouseEvent) {
//     // ამოწმებს, რომ კლიკი არ მომხდარა ამ ელემენტზე
//     if (!this.el.nativeElement.contains(event.target)) {
//       this.clickOutside.emit();
//     }
//   }

// }
