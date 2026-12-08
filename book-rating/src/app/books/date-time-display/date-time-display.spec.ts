import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DateTimeDisplay } from './date-time-display';

describe('DateTimeDisplay', () => {
  let component: DateTimeDisplay;
  let fixture: ComponentFixture<DateTimeDisplay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DateTimeDisplay],
    }).compileComponents();

    fixture = TestBed.createComponent(DateTimeDisplay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
