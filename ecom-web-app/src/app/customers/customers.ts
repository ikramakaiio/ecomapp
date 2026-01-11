import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';


@Component({
  selector: 'app-customers',
  imports: [],
  templateUrl: './customers.html',
  styleUrl: './customers.css',
})
export class Customers implements OnInit {
  customers: any = [];
  constructor(private http: HttpClient, private router: Router, private cdr: ChangeDetectorRef) {
  }

  ngOnInit(): void {
    this.http.get("http://localhost:8888/customer-service/customers").subscribe({
      next: (data: any) => {
        if (data._embedded && data._embedded.customers) {
          this.customers = data._embedded.customers;
          this.cdr.detectChanges();
        } else {
          this.customers = [];
        }
      },
      error: (err) => {
        console.error("API ERROR:", err);
      }
    });
  }

  getBills(c: any) {
    this.router.navigateByUrl("/bills/" + c.id);
  }
}
