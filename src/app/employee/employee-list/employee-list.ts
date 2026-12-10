import { Component, inject, OnInit,ChangeDetectorRef } from '@angular/core';
import { EmployeeService } from '../../employee';
import { Employee } from '../../employee.model';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Resourcedemo } from '../resourcedemo/resourcedemo';
import { HttpResourceDemo } from '../http-resource-demo/http-resource-demo';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
  imports: [Resourcedemo, HttpResourceDemo],
})
export class EmployeeList implements OnInit {
  private employeeService = inject(EmployeeService);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);
  
  employees: Employee[] = [];
  searchTerm = '';
  isLoading = false;
  errorMessage = '';

  get filteredEmployees(): Employee[] {
    const query = this.searchTerm.trim().toLowerCase();

    return this.employees.filter(employee => {
      const department = employee.professionalDetails?.department;

      return employee.personalDetails.name.toLowerCase().includes(query) ||
        employee.personalDetails.email.toLowerCase().includes(query) ||
        (typeof department === 'string' &&
          department.toLowerCase().includes(query));
    });
  }

  ngOnInit(): void {
    this.isLoading = true;

    this.employeeService.getEmployees().subscribe({
      next: employees => {
        this.employees = employees;
        console.log("employees",employees)
        this.isLoading = false;
         this.cdr.detectChanges();
      },
      
      error: (error:HttpErrorResponse) => {
        console.error('Failed to load employees:', error);
        this.errorMessage = 'Unable to load employees. Please try again later.';
        this.isLoading = false;
         this.cdr.detectChanges();
      },
    });
  }

  navigateToAddEmployee(): void {
    this.router.navigate(['/employess/add']);
  }

      editEmployee(id: string) {
      this.router.navigate(['/employess/edit', id]);
    }

    

        deleteEmployee(id: string) {
        const confirmed = confirm(
        'Are you sure you want to delete this employee?'
      );

      if (!confirmed) {
        return;
      }
       this.employeeService.deleteEmployee(id).subscribe({

    next: () => {
      alert('Employee deleted successfully!');

      this.employees =
        this.employees.filter(employee => employee.id !== id);
    },

    error: error => {
      console.error('Failed to delete employee:', error);
      alert('Failed to delete employee.');
    }

  });
  }
}
