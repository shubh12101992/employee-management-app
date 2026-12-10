import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AiSummery } from './ai-summery';

describe('AiSummery', () => {
  let component: AiSummery;
  let fixture: ComponentFixture<AiSummery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiSummery],
    }).compileComponents();

    fixture = TestBed.createComponent(AiSummery);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
