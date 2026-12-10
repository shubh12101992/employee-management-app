import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResourceDemo } from './http-resource-demo';

describe('HttpResourceDemo', () => {
  let component: HttpResourceDemo;
  let fixture: ComponentFixture<HttpResourceDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpResourceDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(HttpResourceDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
