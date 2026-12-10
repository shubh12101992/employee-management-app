import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { EditEmployee } from './edit-employee';
import { EmployeeService } from '../../employee';
import { of } from 'rxjs';
import { describe, it, expect, beforeEach, vi } from 'vitest';

beforeEach(async () => {
   

const routerMock = {
  navigate: vi.fn()
};

const activatedRouteMock = {
  snapshot: {
    paramMap: {
      get: vi.fn().mockReturnValue('101')
    }
  }
};
  await TestBed.configureTestingModule({
    imports: [EditEmployee],
  }).compileComponents();
});
