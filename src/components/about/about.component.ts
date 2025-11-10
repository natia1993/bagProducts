import { Component, inject } from '@angular/core';
import { SharedService } from '../../app/servisec/search.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
 showBag=inject(SharedService)
    get hideBag(): boolean {
    return !this.showBag.isBag;
  }
}
