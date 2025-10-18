import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CompoundService } from '../../services/compound.service';

@Component({
  selector: 'app-compound-create',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './compound-create.component.html',
  styleUrl: './compound-create.component.scss'
})
export class CompoundCreateComponent {
  compoundForm: FormGroup;
  saving = false;

  constructor(
    private fb: FormBuilder,
    private compoundService: CompoundService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.compoundForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(1)]],
      image: [''],
      description: ['']
    });
  }

  onSubmit(): void {
    if (this.compoundForm.valid) {
      this.saving = true;
      this.compoundService.createCompound(this.compoundForm.value).subscribe({
        next: (created) => {
          this.saving = false;
          this.snackBar.open('Compound created', 'Close', { duration: 3000 });
          this.router.navigate(['/compounds', created.id]);
        },
        error: (err) => {
          this.saving = false;
          this.snackBar.open('Failed to create compound', 'Close', { duration: 3000 });
          console.error('Error creating compound:', err);
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/compounds']);
  }
}
