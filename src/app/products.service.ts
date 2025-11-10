import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../components/shop/product.model';
  // პროდუქტის მოდელის იმპორტი

@Injectable({
  providedIn: 'root'  // ეს უზრუნველყოფს, რომ სერვისი იყოს Singleton აპლიკაციისთვის
})
export class JsonDataService {

  private apiUrl = 'assets/products.json';  // JSON ფაილის URL

  constructor(private http: HttpClient) {}

  // მიიღებს JSON მონაცემებს (პროდუქტებს)
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);  // JSON მონაცემების დაბრუნება
  }
}
