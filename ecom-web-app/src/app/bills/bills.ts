import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bills',
  imports: [CommonModule],
  templateUrl: './bills.html',
  styleUrls: ['./bills.css'],
})
export class Bills implements OnInit {
  bills: any = [];
  customerId!: number;

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.customerId = this.route.snapshot.params['customerId'];
    // Backend doesn't support search by customer, so we fetch all and filter (User Constraint)
    this.http.get("http://localhost:8888/billing-service/bills").subscribe({
      next: (data: any) => {
        if (data._embedded && data._embedded.bills) {
          const allBills = data._embedded.bills;
          // Client-side filtering
          this.bills = allBills.filter((b: any) => b.customerId == this.customerId);
          this.cdr.detectChanges();
        } else {
          this.bills = [];
        }
      },
      error: (err) => {
        console.error("API ERROR:", err);
      }
    });
  }
  getBillDetails(b: any) {
    this.router.navigateByUrl("/bill-details/" + b.id);
  }

}
