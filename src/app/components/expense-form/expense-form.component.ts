import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ExpenseService } from '../../services/expense.service';

@Component({
  selector: 'app-expense-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './expense-form.component.html',
  styleUrl: './expense-form.component.css'
})
export class ExpenseFormComponent implements OnInit {
  categories = ['Food', 'Transport', 'Entertainment', 'Other'];
  editId: number | null = null;
  expenseForm: ReturnType<FormBuilder['group']>;

  constructor(
    private fb: FormBuilder,
    private expenseService: ExpenseService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.expenseForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      amount: [0, [Validators.required, Validators.min(1)]],
      category: ['Food', Validators.required],
      date: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.editId = Number(idParam);
      const existing = this.expenseService.getById(this.editId);
      if (existing) {
        this.expenseForm.patchValue(existing);
      }
    }
  }

  onSubmit(): void {
    if (this.expenseForm.invalid) return;

    const value = this.expenseForm.value as {
      title: string; amount: number; category: string; date: string;
    };

    if (this.editId) {
      this.expenseService.update(this.editId, value);
    } else {
      this.expenseService.add(value);
    }
    this.router.navigate(['/expenses']);
  }
}
