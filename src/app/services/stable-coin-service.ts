import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { StableCoinsStatistics } from '../models/stable-coins-statistics';

@Injectable({
  providedIn: 'root'
})
export class StableCoinService {
  
  private apiUrl = 'http://localhost:8080/hello'; 
  constructor(private http: HttpClient) {}

  getStableCoins(): Observable<StableCoinsStatistics[]> {
    return this.http.get<StableCoinsStatistics[]>(this.apiUrl);
  }

}
