import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CompoundService, Compound } from '../../services/compound.service';

@Component({
  selector: 'app-compound-edit',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './compound-edit.component.html',
  styleUrl: './compound-edit.component.scss'
})
export class CompoundEditComponent implements OnInit {
  compoundForm: FormGroup;
  compound: Compound | null = null;
  loading = false;
  saving = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private compoundService: CompoundService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.compoundForm = this.fb.group({
      CompoundName: ['', [Validators.required, Validators.minLength(1)]],
      strImageSource: [''],
      CompoundDescription: ['']
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      if (id) {
        this.loadCompound(id);
      }
    });
  }

  loadCompound(id: number): void {
    this.loading = true;
    this.error = null;

    this.compoundService.getCompound(id).subscribe({
      next: (compound: Compound) => {
        this.compound = compound;
        this.compoundForm.patchValue({
          CompoundName: compound.CompoundName,
          strImageSource: compound.strImageSource || '',
          CompoundDescription: compound.CompoundDescription || ''
        });
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load compound details';
        this.loading = false;
        console.error('Error loading compound:', err);
      }
    });
  }

  onSubmit(): void {
    if (this.compoundForm.valid && this.compound) {
      this.saving = true;
      const formData = this.compoundForm.value;

      // API expects the new field names
      const payload = {
        CompoundName: formData.CompoundName,
        CompoundDescription: formData.CompoundDescription,
        strImageSource: formData.strImageSource
      };

      this.compoundService.updateCompound(this.compound.id, payload).subscribe({
        next: (updatedCompound: Compound) => {
          this.saving = false;
          this.snackBar.open('Compound updated successfully!', 'Close', {
            duration: 3000
          });
          this.router.navigate(['/compounds', updatedCompound.id]);
        },
        error: (err) => {
          this.saving = false;
          this.snackBar.open('Failed to update compound', 'Close', {
            duration: 3000
          });
          console.error('Error updating compound:', err);
        }
      });
    }
  }

  onCancel(): void {
    if (this.compound) {
      this.router.navigate(['/compounds', this.compound.id]);
    } else {
      this.router.navigate(['/compounds']);
    }
  }

  getFieldError(fieldName: string): string {
    const field = this.compoundForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return `${fieldName} is required`;
      }
      if (field.errors['minlength']) {
        return `${fieldName} must be at least ${field.errors['minlength'].requiredLength} characters`;
      }
    }
    return '';
  }
}
