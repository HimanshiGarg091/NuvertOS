import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Compound {
  id: number;
  CompoundName: string;
  strImageSource: string;
  CompoundDescription: string;
  dateModified?: string;
}

export interface PaginatedResponse {
  data: Compound[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class CompoundService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  // GET /api/compounds?page=1&limit=10
  // getCompounds(page: number = 1, limit: number = 10): Observable<PaginatedResponse> {
  //   const params = new HttpParams()
  //     .set('page', page.toString())
  //     .set('limit', limit.toString());
    
  //   return this.http.get<PaginatedResponse>(`${this.apiUrl}/compounds`, { params });
  // }
  getCompounds(page?: number, limit?: number): Observable<PaginatedResponse> {
    let params = new HttpParams();
    if (page !== undefined && limit !== undefined) {
      params = params.set('page', page.toString()).set('limit', limit.toString());
    }
    return this.http.get<PaginatedResponse>(`${this.apiUrl}/compounds`, { params });
  }


  // GET /api/compounds/:id
  getCompound(id: number): Observable<Compound> {
    return this.http.get<Compound>(`${this.apiUrl}/compounds/${id}`);
  }

  // POST /api/compounds
  createCompound(compound: Partial<Compound>): Observable<Compound> {
    return this.http.post<Compound>(`${this.apiUrl}/compounds`, compound);
  }

  // PUT /api/compounds/:id
  updateCompound(id: number, compound: Partial<Compound>): Observable<Compound> {
    return this.http.put<Compound>(`${this.apiUrl}/compounds/${id}`, compound);
  }

  // DELETE /api/compounds/:id
  deleteCompound(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/compounds/${id}`);
  }
}
