import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CompoundService, Compound, PaginatedResponse } from '../../services/compound.service';

@Component({
  selector: 'app-compound-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './compound-list.component.html',
  styleUrl: './compound-list.component.scss'
})
export class CompoundListComponent implements OnInit {
  compounds: Compound[] = [];
  loading = false;
  error: string | null = null;
  
  // Pagination
  page = 1;
  limit = 10;
  total = 0;
  totalPages = 0;

  constructor(private compoundService: CompoundService, private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.loadCompounds();
  }

  // loadCompounds(): void {
  //   this.loading = true;
  //   this.error = null;
    
  //   // this.compoundService.getCompounds(this.page, this.limit).subscribe({
  //   this.compoundService.getCompounds().subscribe({

  //     next: (response: PaginatedResponse) => {
  //       this.compounds = response.data;
  //       this.total = response.pagination.total;
  //       this.totalPages = response.pagination.totalPages;
  //       this.loading = false;
  //     },
  //     error: (err) => {
  //       this.error = 'Failed to load compounds';
  //       this.loading = false;
  //       console.error('Error loading compounds:', err);
  //     }
  //   });
  // }

  //new loadcompunds suggested by gpt
  loadCompounds(): void {
  this.loading = true;
  this.error = null;
  this.compoundService.getCompounds(this.page, this.limit).subscribe({
    next: (response: PaginatedResponse) => {
      this.compounds = response.data;
      this.total = response.pagination?.total || 0;
      this.totalPages = response.pagination?.totalPages || 0;
      this.loading = false;
    },
    error: (err) => {
      this.error = 'Failed to load compounds';
      this.loading = false;
      console.error('Error loading compounds:', err);
    }
  });
}


  onPageChange(event: PageEvent): void {
    this.page = event.pageIndex + 1;
    this.limit = event.pageSize;
    this.loadCompounds();
  }

  getImageUrl(compound: Compound): string {
    return compound.strImageSource || 'assets/no-image.svg';
  }

  onDelete(compound: Compound, event: Event): void {
    // prevent the card's routerLink from firing
    event.stopPropagation();
    event.preventDefault();
  if (!confirm(`Delete "${compound.CompoundName}"?`)) return;
    this.loading = true;
    this.compoundService.deleteCompound(compound.id).subscribe({
      next: () => {
        this.snackBar.open('Compound deleted', 'Close', { duration: 3000 });
        // reload list
        this.loadCompounds();
      },
      error: (err) => {
        this.loading = false;
        this.snackBar.open('Failed to delete compound', 'Close', { duration: 3000 });
        console.error('Error deleting compound:', err);
      }
    });
  }
}
