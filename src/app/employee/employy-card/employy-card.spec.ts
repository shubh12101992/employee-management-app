import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployyCard } from './employy-card';

describe('EmployyCard', () => {
  let component: EmployyCard;
  let fixture: ComponentFixture<EmployyCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployyCard],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployyCard);
    fixture.componentRef.setInput('employee', {
      id: '101',
      employeeType: 'Permanent',
      status: 'Active',
      personalDetails: { name: 'John', email: 'john@example.com' },
      professionalDetails: {
        role: 'Angular Developer',
        experience: 7,
        department: 'IT',
        minExperience: 5,
        maxExperience: 10,
      },
      address: { city: 'Pune', state: 'Maharashtra', pincode: '411001' },
      skills: ['Angular', 'TypeScript'],
      dynamicDetails: { programmingLanguage: 'TypeScript' },
    });
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
