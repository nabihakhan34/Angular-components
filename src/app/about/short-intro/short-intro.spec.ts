import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShortIntro } from './short-intro';

describe('ShortIntro', () => {
  let component: ShortIntro;
  let fixture: ComponentFixture<ShortIntro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShortIntro]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShortIntro);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
