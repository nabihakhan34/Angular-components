import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TravelImg } from './travel-img';

describe('TravelImg', () => {
  let component: TravelImg;
  let fixture: ComponentFixture<TravelImg>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TravelImg]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TravelImg);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
