//import { Component } from '@angular/core';
import {AfterViewInit, Component, OnInit, ViewChild} from '@angular/core';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { StableCoinsStatistics } from '../../models/stable-coins-statistics';
import { StableCoinService } from '../../services/stable-coin-service';
import { MatSortModule, MatSort } from '@angular/material/sort';


/*
@Component({
  selector: 'app-stable-coin-list',
  imports: [],
  templateUrl: './stable-coin-list.html',
  styleUrl: './stable-coin-list.css'
})
export class StableCoinList {}
*/

@Component({
  selector: 'app-stable-coin-list',
  standalone: true,
  styleUrl: './stable-coin-list.css',
  templateUrl: './stable-coin-list.html',
  imports: [MatTableModule, MatPaginatorModule, MatSortModule],
})
export class StableCoinList implements AfterViewInit, OnInit {
   displayedColumns: string[] = ['symbol', 'highPrice', 'lowPrice', 'priceChange', 'priceChangePercent', 'volume'];
  dataSource = new MatTableDataSource<StableCoinsStatistics>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
   @ViewChild(MatSort) sort!: MatSort;


    constructor(private stableCoinService: StableCoinService) {}
   // connecting to service class in which APIs is being called from backend
    ngOnInit(): void {
      this.stableCoinService.getStableCoins().subscribe({
        next: (data) => {
          console.log('Data received:', data); // ✅ should log in console
          this.dataSource.data = data;

           this.dataSource.paginator = this.paginator;
            this.dataSource.sort = this.sort;
        },
        error: (err) => {
          console.error('API error:', err);
        }
      });
    }
      ngAfterViewInit() {
         this.dataSource.paginator = this.paginator;
         this.dataSource.sort = this.sort;
      }
}

