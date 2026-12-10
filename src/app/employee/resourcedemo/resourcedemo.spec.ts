import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Resourcedemo } from './resourcedemo';

describe('Resourcedemo', () => {
  let component: Resourcedemo;
  let fixture: ComponentFixture<Resourcedemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Resourcedemo],
    }).compileComponents();

    fixture = TestBed.createComponent(Resourcedemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
