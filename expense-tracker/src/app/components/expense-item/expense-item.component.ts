import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Expense } from '../../models/expense.model';

@Component({
  selector: 'app-expense-item',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './expense-item.component.html',
  styleUrl: './expense-item.component.css'
})
export class ExpenseItemComponent {
  @Input() expense!: Expense;
  @Output() deleteExpense = new EventEmitter<number>();

  onDelete(): void {
    this.deleteExpense.emit(this.expense.id);
  }

  get categoryClass(): string {
    return 'badge-' + this.expense.category.toLowerCase();
  }
}
