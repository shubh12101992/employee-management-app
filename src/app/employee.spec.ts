import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { API_URL } from './app.token';
import { EmployeeService } from './employee';
import { Employee } from './employee.model';
import { vi } from 'vitest';

describe('EmployeeService', () => {
  let service: EmployeeService;
  let httpTestingController: HttpTestingController;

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

    skills: ['Angular', 'TypeScript', 'JavaScript'],

    dynamicDetails: {
      programmingLanguage: 'TypeScript',
    },
  },
];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_URL, useValue: 'http://localhost:3000/employees' },
      ],
    });

    service = TestBed.inject(EmployeeService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all employees', () => {
  service.getEmployees().subscribe((employees) => {
    expect(employees).toEqual(mockEmployees);
    expect(employees.length).toBe(1);
  });

  const req = httpTestingController.expectOne(
    'http://localhost:3000/employees'
  );

  expect(req.request.method).toBe('GET');

  req.flush(mockEmployees);
});


it('should add a new employee', () => {
  const newEmployee: Omit<Employee, 'id'> = {
    employeeType: 'Permanent',
    status: 'Active',

    personalDetails: {
      name: 'Priya Sharma',
      email: 'priya@gmail.com',
    },

    professionalDetails: {
      role: 'Angular Developer',
      experience: 4,
      department: 'IT',
      minExperience: 2,
      maxExperience: 6,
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
  };

  const mockResponse: Employee = {
    id: '2',
    ...newEmployee,
  };

  service.addEmployee(newEmployee).subscribe((employee) => {
    expect(employee).toEqual(mockResponse);
  });

  const req = httpTestingController.expectOne(
    'http://localhost:3000/employees'
  );

  expect(req.request.method).toBe('POST');
  expect(req.request.body).toEqual(newEmployee);

  req.flush(mockResponse);
});

it('should fetch employee by id', () => {
  const mockEmployee: Employee = mockEmployees[0];

  service.getEmployeeById('1').subscribe((employee) => {
    expect(employee).toEqual(mockEmployee);
  });

  const req = httpTestingController.expectOne(
    'http://localhost:3000/employees/1'
  );

  expect(req.request.method).toBe('GET');

  req.flush(mockEmployee);
});
it('should delete an employee', () => {
  service.deleteEmployee('1').subscribe((response) => {
    expect(response).toBeNull();
  });

  const req = httpTestingController.expectOne(
    'http://localhost:3000/employees/1'
  );

  expect(req.request.method).toBe('DELETE');

  req.flush(null);
});

it.each([
  { status: 401, statusText: 'Unauthorized' },
  { status: 403, statusText: 'Forbidden' },
  { status: 404, statusText: 'Not Found' },
])('should not retry getEmployees after HTTP $status', ({ status, statusText }) => {
  const errorSpy = vi.fn();

  service.getEmployees().subscribe({ error: errorSpy });

  const req = httpTestingController.expectOne(
    'http://localhost:3000/employees'
  );
  expect(req.request.method).toBe('GET');
  req.flush('Request rejected', { status, statusText });

  expect(errorSpy).toHaveBeenCalledTimes(1);
  expect(errorSpy.mock.calls[0][0].status).toBe(status);
  httpTestingController.expectNone('http://localhost:3000/employees');
});

it('should retry twice when server returns 500 error', async () => {
  vi.useFakeTimers();

  try {
    const errorSpy = vi.fn();

    service.getEmployees().subscribe({
      error: errorSpy,
    });

    // First attempt: 500 error
    const firstReq = httpTestingController.expectOne(
      'http://localhost:3000/employees'
    );

    firstReq.flush('Server Error', {
      status: 500,
      statusText: 'Internal Server Error',
    });

    // First retry after 1 second
    await vi.advanceTimersByTimeAsync(1000);

    const secondReq = httpTestingController.expectOne(
      'http://localhost:3000/employees'
    );

    secondReq.flush('Server Error', {
      status: 500,
      statusText: 'Internal Server Error',
    });

    // Second retry after another 1 second
    await vi.advanceTimersByTimeAsync(1000);

    const thirdReq = httpTestingController.expectOne(
      'http://localhost:3000/employees'
    );

    thirdReq.flush('Server Error', {
      status: 500,
      statusText: 'Internal Server Error',
    });

    // Verify final error
    expect(errorSpy).toHaveBeenCalledTimes(1);
    expect(errorSpy.mock.calls[0][0].status).toBe(500);

    // Verify no more retry requests
    httpTestingController.expectNone(
      'http://localhost:3000/employees'
    );
  } finally {
    vi.useRealTimers();
  }
});

it('should return employees when retry succeeds', async () => {
  vi.useFakeTimers();

  try {
    let actualEmployees: Employee[] | undefined;

    service.getEmployees().subscribe({
      next: (employees) => {
        actualEmployees = employees;
      },
      error: (error) => {
        throw error;
      },
    });

    // First request: 500 error
    const firstReq = httpTestingController.expectOne(
      'http://localhost:3000/employees'
    );

    firstReq.flush('Server Error', {
      status: 500,
      statusText: 'Internal Server Error',
    });

    // Trigger first retry
    await vi.advanceTimersByTimeAsync(1000);

    const secondReq = httpTestingController.expectOne(
      'http://localhost:3000/employees'
    );

    secondReq.flush('Server Error', {
      status: 500,
      statusText: 'Internal Server Error',
    });

    // Trigger second retry
    await vi.advanceTimersByTimeAsync(1000);

    const thirdReq = httpTestingController.expectOne(
      'http://localhost:3000/employees'
    );

    // Third request succeeds
    thirdReq.flush(mockEmployees);

    expect(actualEmployees).toEqual(mockEmployees);
  } finally {
    vi.useRealTimers();
  }
});

it('should return an empty array when there are no employees', () => {
  let actualEmployees: Employee[] | undefined;

  service.getEmployees().subscribe((employees) => {
    actualEmployees = employees;
  });

  const req = httpTestingController.expectOne(
    'http://localhost:3000/employees'
  );
  req.flush([]);

  expect(actualEmployees).toEqual([]);
});

it('should update an employee with PUT and return the updated employee', () => {
  const employee: Employee = {
    ...mockEmployees[0],
    personalDetails: {
      ...mockEmployees[0].personalDetails,
      name: 'Updated Name',
    },
  };
  let actualEmployee: Employee | undefined;

  service.updateEmployee(employee.id, employee).subscribe((response) => {
    actualEmployee = response;
  });

  const req = httpTestingController.expectOne(
    'http://localhost:3000/employees/1'
  );
  expect(req.request.method).toBe('PUT');
  expect(req.request.body).toEqual(employee);
  req.flush(employee);

  expect(actualEmployee).toEqual(employee);
});

it('should propagate addEmployee HTTP errors', () => {
  const newEmployee: Omit<Employee, 'id'> = {
    employeeType: 'Permanent',
    status: 'Active',
    personalDetails: {
      name: 'Priya Sharma',
      email: 'priya@gmail.com',
    },
    professionalDetails: {
      role: 'Angular Developer',
      experience: 4,
      department: 'IT',
      minExperience: 2,
      maxExperience: 6,
    },
    address: {
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411001',
    },
    skills: ['Angular', 'TypeScript'],
    dynamicDetails: {},
  };
  const errorSpy = vi.fn();

  service.addEmployee(newEmployee).subscribe({ error: errorSpy });

  const req = httpTestingController.expectOne(
    'http://localhost:3000/employees'
  );
  expect(req.request.method).toBe('POST');
  expect(req.request.body).toEqual(newEmployee);
  req.flush('Server Error', {
    status: 500,
    statusText: 'Internal Server Error',
  });

  expect(errorSpy).toHaveBeenCalledTimes(1);
  expect(errorSpy.mock.calls[0][0].status).toBe(500);
});

it('should propagate getEmployeeById HTTP errors', () => {
  const errorSpy = vi.fn();

  service.getEmployeeById('missing').subscribe({ error: errorSpy });

  const req = httpTestingController.expectOne(
    'http://localhost:3000/employees/missing'
  );
  expect(req.request.method).toBe('GET');
  req.flush('Employee not found', {
    status: 404,
    statusText: 'Not Found',
  });

  expect(errorSpy).toHaveBeenCalledTimes(1);
  expect(errorSpy.mock.calls[0][0].status).toBe(404);
});

it('should propagate updateEmployee HTTP errors', () => {
  const employee = mockEmployees[0];
  const errorSpy = vi.fn();

  service.updateEmployee(employee.id, employee).subscribe({ error: errorSpy });

  const req = httpTestingController.expectOne(
    'http://localhost:3000/employees/1'
  );
  expect(req.request.method).toBe('PUT');
  expect(req.request.body).toEqual(employee);
  req.flush('Server Error', {
    status: 500,
    statusText: 'Internal Server Error',
  });

  expect(errorSpy).toHaveBeenCalledTimes(1);
  expect(errorSpy.mock.calls[0][0].status).toBe(500);
});

it('should propagate deleteEmployee HTTP errors', () => {
  const errorSpy = vi.fn();

  service.deleteEmployee('1').subscribe({ error: errorSpy });

  const req = httpTestingController.expectOne(
    'http://localhost:3000/employees/1'
  );
  expect(req.request.method).toBe('DELETE');
  req.flush('Server Error', {
    status: 500,
    statusText: 'Internal Server Error',
  });

  expect(errorSpy).toHaveBeenCalledTimes(1);
  expect(errorSpy.mock.calls[0][0].status).toBe(500);
});

it('should handle empty response for getEmployees', () => {
  let actualEmployees: Employee[] | undefined;

  service.getEmployees().subscribe((employees) => {
    actualEmployees = employees;
  });

  const req = httpTestingController.expectOne(
    'http://localhost:3000/employees'
  );
  req.flush([]);  })

  afterEach(() => {
    httpTestingController.verify();
  });
});