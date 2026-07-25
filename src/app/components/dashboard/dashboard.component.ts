import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ExpenseService } from '../../services/expense.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  constructor(public expenseService: ExpenseService) {}

  get categoryTotals() {
    return this.expenseService.getCategoryTotals();
  }

  get maxTotal(): number {
    const totals = this.categoryTotals.map(c => c.total);
    return Math.max(...totals, 1);
  }

  barWidth(total: number): string {
    return (total / this.maxTotal) * 100 + '%';
  }
}
