import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Employee } from '../../employee.model';
import { EmployeeService } from '../../employee';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;
 
  const mockEmployees: Employee[] = [
  {
    id: '101',
    employeeType: 'Permanent',
    status: 'Active',
    personalDetails: {
      name: 'Rahul',
      email: 'rahul@gmail.com'
    },
    professionalDetails: {
      role: 'Developer',
      experience: 5,
      department: 'IT',
      minExperience: 2,
      maxExperience: 8
    },
    address: {
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411001'
    },
    skills: ['Angular'],
    dynamicDetails: {}
  },
  {
    id: '102',
    employeeType: 'Permanent',
    status: 'Inactive',
    personalDetails: {
      name: 'Priya',
      email: 'priya@gmail.com'
    },
    professionalDetails: {
      role: 'Tester',
      experience: 3,
      department: 'HR',
      minExperience: 1,
      maxExperience: 5
    },
    address: {
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411001'
    },
    skills: ['Testing'],
    dynamicDetails: {}
  },
  {
    id: '103',
    employeeType: 'Contract',
    status: 'Active',
    personalDetails: {
      name: 'Amit',
      email: 'amit@gmail.com'
    },
    professionalDetails: {
      role: 'Manager',
      experience: 6,
      department: 'IT',
      minExperience: 3,
      maxExperience: 10
    },
    address: {
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001'
    },
    skills: ['Management'],
    dynamicDetails: {}
  }
];

 const employeeServiceMock = {
  getEmployees: vi.fn().mockReturnValue(of(mockEmployees))
};
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [
        {
          provide: EmployeeService,
           useValue: employeeServiceMock
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should initialize employeeCount with 5', () => {
  expect(component.employeeCount()).toBe(5);
});

it('should reset employeeCount to 2', () => {
  component.resetCount();

  expect(component.employeeCount()).toBe(2);
});

it('should increase employeeCount by 1', () => {
  component.addEmployee();

  expect(component.employeeCount()).toBe(6);
});

it('should decrease employeeCount by 1', () => {
  component.removeEmployee();

  expect(component.employeeCount()).toBe(4);
});

it('should log active employee count when effect runs', async () => {
  const consoleSpy = vi.spyOn(console, 'log');

  fixture.detectChanges();
  await fixture.whenStable();

  expect(consoleSpy).toHaveBeenCalledWith(
    'active employee count is:',
    2
  );

  consoleSpy.mockRestore();
});

it('should run effect when active employee count changes', async () => {
  const consoleSpy = vi.spyOn(console, 'log');

  fixture.detectChanges();
  await fixture.whenStable();

  component.updateEmployeeStatus('102', 'Active');
  await fixture.whenStable();

  expect(consoleSpy).toHaveBeenCalledWith(
    'active employee count is:',
    3
  );

  consoleSpy.mockRestore();
});

});
