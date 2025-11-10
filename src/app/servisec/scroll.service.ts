import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ScrollService {
  private shouldScroll = false;
  constructor() { }
    // Getter for the flag
  getScrollFlag(): boolean {
    return this.shouldScroll;
  }

  // Setter for the flag (when clicked, this is set to true)
  setScrollFlag(value: boolean): void {
    this.shouldScroll = value;
  }
}
