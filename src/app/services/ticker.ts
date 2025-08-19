import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TickerStatistics } from '../models/ticker-statistics';

@Injectable({ providedIn: 'root' })
export class TickerService {
  private apiUrl = 'http://localhost:8080/hello'; // 🔹 Replace with your API

  constructor(private http: HttpClient) {}

  getTickerStats(): Observable<TickerStatistics[]> {
    return this.http.get<TickerStatistics[]>(this.apiUrl);
  }
}
