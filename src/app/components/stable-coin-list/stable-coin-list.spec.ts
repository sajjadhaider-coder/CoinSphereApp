import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StableCoinList } from './stable-coin-list';

describe('StableCoinList', () => {
  let component: StableCoinList;
  let fixture: ComponentFixture<StableCoinList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StableCoinList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StableCoinList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
