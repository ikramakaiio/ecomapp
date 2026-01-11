import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { of } from 'rxjs';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
})
export class Products implements OnInit {
  products: any = [];
  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {
  }

  ngOnInit(): void {
    this.http.get("http://localhost:8888/inventory-service/products").subscribe({
      next: (data: any) => {
        console.log("RECEIVED DATA:", data);
        if (data._embedded && data._embedded.products) {
          this.products = data._embedded.products;
          console.log("PRODUCTS ASSIGNED:", this.products);
          this.cdr.detectChanges(); // FORCE update
        } else {
          console.warn("NO PRODUCTS FOUND IN _embedded", data);
          this.products = [];
        }
      },
      error: (err) => {
        console.error("API ERROR:", err);
      }
    });
  }

  protected readonly of = of;
}
