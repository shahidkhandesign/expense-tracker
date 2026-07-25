import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ExpenseService } from '../../services/expense.service';
import { ExpenseItemComponent } from '../expense-item/expense-item.component';
import { CategoryFilterPipe } from '../../pipes/category-filter.pipe';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [CommonModule, RouterLink, ExpenseItemComponent, CategoryFilterPipe],
  templateUrl: './expense-list.component.html',
  styleUrl: './expense-list.component.css'
})
export class ExpenseListComponent {
  selectedCategory = 'All';
  categories = ['All', 'Food', 'Transport', 'Entertainment', 'Other'];

  constructor(public expenseService: ExpenseService) {}

  onDelete(id: number): void {
    this.expenseService.delete(id);
  }
}
