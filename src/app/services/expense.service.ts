import { Injectable, signal } from '@angular/core';
import { Expense } from '../models/expense.model';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  private storageKey = 'expenses';
  expenses = signal<Expense[]>(this.loadFromStorage());

  private loadFromStorage(): Expense[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [
      { id: 1, title: 'Groceries', amount: 1200, category: 'Food', date: '2026-07-01' },
      { id: 2, title: 'Bus Pass', amount: 500, category: 'Transport', date: '2026-07-05' },
      { id: 3, title: 'Netflix', amount: 649, category: 'Entertainment', date: '2026-07-10' }
    ];
  }

  private saveToStorage(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.expenses()));
  }

  getAll(): Expense[] {
    return this.expenses();
  }

  getById(id: number): Expense | undefined {
    return this.expenses().find(e => e.id === id);
  }

  add(expense: Omit<Expense, 'id'>): void {
    const newExpense: Expense = { ...expense, id: Date.now() };
    this.expenses.update(list => [...list, newExpense]);
    this.saveToStorage();
  }

  update(id: number, updated: Omit<Expense, 'id'>): void {
    this.expenses.update(list =>
      list.map(e => (e.id === id ? { ...updated, id } : e))
    );
    this.saveToStorage();
  }

  delete(id: number): void {
    this.expenses.update(list => list.filter(e => e.id !== id));
    this.saveToStorage();
  }

  getTotal(): number {
    return this.expenses().reduce((sum, e) => sum + Number(e.amount), 0);
  }

  getCategoryTotals(): { category: string; total: number }[] {
    const totals = new Map<string, number>();
    this.expenses().forEach(e => {
      totals.set(e.category, (totals.get(e.category) || 0) + Number(e.amount));
    });
    return Array.from(totals, ([category, total]) => ({ category, total }));
  }
}
