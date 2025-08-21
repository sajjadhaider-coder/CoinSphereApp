import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TradingBots } from './trading-bots';

describe('TradingBots', () => {
  let component: TradingBots;
  let fixture: ComponentFixture<TradingBots>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TradingBots]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TradingBots);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
