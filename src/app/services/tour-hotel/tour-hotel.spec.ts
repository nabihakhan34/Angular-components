import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourHotel } from './tour-hotel';

describe('TourHotel', () => {
  let component: TourHotel;
  let fixture: ComponentFixture<TourHotel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TourHotel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TourHotel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
