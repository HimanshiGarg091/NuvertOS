import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CompoundService, Compound } from '../../services/compound.service';

@Component({
  selector: 'app-compound-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule
    ,MatSnackBarModule
  ],
  templateUrl: './compound-detail.component.html',
  styleUrl: './compound-detail.component.scss'
})
export class CompoundDetailComponent implements OnInit {
  compound: Compound | null = null;
  loading = false;
  error: string | null = null;

  constructor(
    private compoundService: CompoundService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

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
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load compound details';
        this.loading = false;
        console.error('Error loading compound:', err);
      }
    });
  }

  getImageUrl(compound: Compound): string {
    return compound.strImageSource || 'assets/no-image.png';
  }

  onDelete(): void {
    if (!this.compound) return;
    if (!confirm('Are you sure you want to delete this compound?')) return;
    this.loading = true;
    this.compoundService.deleteCompound(this.compound.id).subscribe({
      next: () => {
        this.loading = false;
        this.snackBar.open('Compound deleted', 'Close', { duration: 3000 });
        this.router.navigate(['/compounds']);
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Failed to delete compound';
        this.snackBar.open('Failed to delete compound', 'Close', { duration: 3000 });
        console.error('Error deleting compound:', err);
      }
    });
  }
}
