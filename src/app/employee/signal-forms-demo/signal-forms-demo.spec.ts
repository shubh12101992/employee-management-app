import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignalFormsDemo } from './signal-forms-demo';

describe('SignalFormsDemo', () => {
  let component: SignalFormsDemo;
  let fixture: ComponentFixture<SignalFormsDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalFormsDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(SignalFormsDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
