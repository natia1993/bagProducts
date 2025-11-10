import { Routes } from '@angular/router';
import { ShopComponent } from '../components/shop/shop.component';
import { ContactComponent } from '../components/contact/contact.component';
import { ErrorComponent } from '../components/error/error.component';
import { FaqComponent } from '../components/faq/faq.component';
import { ProductsDetailsComponent } from '../components/products-details/products-details.component';
import { CardComponent } from '../components/card/card.component';
import { CartpageComponent } from '../components/cartpage/cartpage.component';

export const routes: Routes = [
  {
    path: 'shop',
    component: ShopComponent,
  },
  {
    path: 'faq',
    component: FaqComponent,
  },
  {
    path: 'gift-card', 
    component: CardComponent,
  },
  {
    path: 'contact',
    component: ContactComponent,
  },
  {
    path: 'product/:id', // დინამიური პარამეტრი (ID)
    component:  ProductsDetailsComponent, // ახალი კომპონენტი, რომელიც დეტალებს აჩვენებს
  },
  {
    path: '', 
    redirectTo: '/shop',
    pathMatch: 'full' 
  },
  {
    path:"cartpage",
    component:CartpageComponent
  },
  {
    path: '**',
    component: ErrorComponent,
  }
];
