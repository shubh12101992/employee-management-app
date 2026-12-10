import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { of, Subject, throwError } from 'rxjs';
import { vi } from 'vitest';
import { API_URL } from '../../app.token';
import { EmployeeService } from '../../employee';
import { Employee } from '../../employee.model';
import { EmployeeList } from './employee-list';

describe('EmployeeList', () => {
  let component: EmployeeList;
  let fixture: ComponentFixture<EmployeeList>;
  let employeeServiceMock: {
    getEmployees: ReturnType<typeof vi.fn>;
    deleteEmployee: ReturnType<typeof vi.fn>;
  };
  let routerMock: {
    navigate: ReturnType<typeof vi.fn>;
  };

  const mockEmployees: Employee[] = [
    {
      id: '1',
      employeeType: 'Permanent',
      status: 'Active',
      personalDetails: {
        name: 'Rahul Sharma',
        email: 'rahul@gmail.com',
      },
      professionalDetails: {
        role: 'Frontend Developer',
        experience: 5,
        department: 'IT',
        minExperience: 3,
        maxExperience: 7,
      },
      address: {
        city: 'Pune',
        state: 'Maharashtra',
        pincode: '411001',
      },
      skills: ['Angular', 'TypeScript'],
      dynamicDetails: {
        programmingLanguage: 'TypeScript',
      },
    },
    {
      id: '2',
      employeeType: 'Permanent',
      status: 'Active',
      personalDetails: {
        name: 'Priya Singh',
        email: 'priya@gmail.com',
      },
      professionalDetails: {
        role: 'Tester',
        experience: 3,
        department: 'Quality',
        minExperience: 1,
        maxExperience: 5,
      },
      address: {
        city: 'Pune',
        state: 'Maharashtra',
        pincode: '411001',
      },
      skills: ['Testing'],
      dynamicDetails: {},
    },
  ];

  beforeEach(async () => {
    employeeServiceMock = {
      getEmployees: vi.fn().mockReturnValue(of(mockEmployees)),
      deleteEmployee: vi.fn().mockReturnValue(of(undefined)),
    };
    routerMock = {
      navigate: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [EmployeeList],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_URL, useValue: 'http://localhost:3000/employees' },
        { provide: EmployeeService, useValue: employeeServiceMock },
        { provide: Router, useValue: routerMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeList);
    component = fixture.componentInstance;
  });

  function searchFor(query: string): void {
    const input = fixture.nativeElement.querySelector(
      '#employee-search',
    ) as HTMLInputElement;
    input.value = query;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }

  function employeeWithoutDepartment(employee: Employee) {
    const professionalDetails = { ...employee.professionalDetails };
    Reflect.deleteProperty(professionalDetails, 'department');

    return { ...employee, professionalDetails };
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getEmployees on component initialization', () => {
    fixture.detectChanges();

    expect(employeeServiceMock.getEmployees).toHaveBeenCalled();
  });

  it('should display the loading state while employees are loading', () => {
    employeeServiceMock.getEmployees.mockReturnValue(new Subject<Employee[]>());

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Loading employees...');
  });

  it('should preserve the empty state when there are no employees', () => {
    employeeServiceMock.getEmployees.mockReturnValue(of([]));

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain(
      'No employees found. Add an employee to get started.',
    );
    expect(compiled.querySelector('#employee-search')).toBeNull();
    expect(compiled.textContent).not.toContain('No employees match your search.');
  });

  it('should display an error state when loading employees fails', () => {
    employeeServiceMock.getEmployees.mockReturnValue(
      throwError(
        () =>
          new HttpErrorResponse({
            status: 500,
            statusText: 'Server Error',
          }),
      ),
    );

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(component.isLoading).toBe(false);
    expect(compiled.textContent).toContain(
      'Unable to load employees. Please try again later.',
    );
    expect(compiled.textContent).not.toContain(
      'No employees found. Add an employee to get started.',
    );
    expect(compiled.querySelector('table')).toBeNull();
  });

  it('should display employee details in the table', () => {
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('table')).toBeTruthy();
    expect(compiled.textContent).toContain('Rahul Sharma');
    expect(compiled.textContent).toContain('rahul@gmail.com');
    expect(compiled.textContent).toContain('Frontend Developer');
    expect(compiled.textContent).toContain('Priya Singh');
  });

  it('should search names case-insensitively and ignore surrounding spaces', () => {
    fixture.detectChanges();

    searchFor('  rAhUl  ');

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Rahul Sharma');
    expect(compiled.textContent).not.toContain('Priya Singh');
  });

  it('should search emails case-insensitively and ignore surrounding spaces', () => {
    fixture.detectChanges();

    searchFor('  PRIYA@GMAIL.COM  ');

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Priya Singh');
    expect(compiled.textContent).not.toContain('Rahul Sharma');
  });

  it('should search departments case-insensitively and ignore surrounding spaces', () => {
    fixture.detectChanges();

    searchFor('  qUaLiTy  ');

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Priya Singh');
    expect(compiled.textContent).not.toContain('Rahul Sharma');
  });

  it('should safely handle a null department during search', () => {
    const employeeWithNullDepartment = {
      ...mockEmployees[0],
      professionalDetails: {
        ...mockEmployees[0].professionalDetails,
        department: null,
      },
    };
    employeeServiceMock.getEmployees.mockReturnValue(
      of([employeeWithNullDepartment]),
    );

    fixture.detectChanges();

    expect(() => searchFor('marketing')).not.toThrow();
    expect(fixture.nativeElement.textContent).toContain(
      'No employees match your search.',
    );
  });

  it('should safely handle a missing department during search', () => {
    employeeServiceMock.getEmployees.mockReturnValue(
      of([employeeWithoutDepartment(mockEmployees[0])]),
    );

    fixture.detectChanges();

    expect(() => searchFor('marketing')).not.toThrow();
    expect(fixture.nativeElement.textContent).toContain(
      'No employees match your search.',
    );
  });

  it('should search by name and email when department is missing', () => {
    employeeServiceMock.getEmployees.mockReturnValue(
      of([
        employeeWithoutDepartment(mockEmployees[0]),
        mockEmployees[1],
      ]),
    );
    fixture.detectChanges();

    searchFor('rahul');
    let compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Rahul Sharma');
    expect(compiled.textContent).not.toContain('Priya Singh');

    searchFor('rahul@gmail.com');
    compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Rahul Sharma');
    expect(compiled.textContent).not.toContain('Priya Singh');
  });

  it('should filter without mutating the original employees array', () => {
    fixture.detectChanges();
    const originalEmployees = component.employees;

    searchFor('rahul');

    expect(component.employees).toBe(originalEmployees);
    expect(component.employees).toEqual(mockEmployees);
    expect(component.filteredEmployees).not.toBe(originalEmployees);
  });

  it('should display a separate no-results message when search has no matches', () => {
    fixture.detectChanges();

    searchFor('not found');

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('No employees match your search.');
    expect(compiled.textContent).not.toContain(
      'No employees found. Add an employee to get started.',
    );
    expect(compiled.querySelector('table')).toBeNull();
  });

  it('should navigate to the add employee page', () => {
    component.navigateToAddEmployee();

    expect(routerMock.navigate).toHaveBeenCalledWith(['/employess/add']);
  });
});
