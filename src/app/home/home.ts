// src/app/home/home.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TickerService } from '../services/ticker';
import { TickerStatistics } from '../models/ticker-statistics';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  tickers: TickerStatistics[] = [];

  constructor(private tickerService: TickerService) {}

  ngOnInit(): void {
    this.tickerService.getTickerStats().subscribe({
      next: (data) => {
        console.log('Data received:', data); // ✅ should log in console
        this.tickers = data;
      },
      error: (err) => {
        console.error('API error:', err);
      }
    });
  }
}
