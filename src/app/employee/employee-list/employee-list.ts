import { Component, DestroyRef, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EmployeeService } from '../../employee';
import { Employee } from '../../employee.model';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Resourcedemo } from '../resourcedemo/resourcedemo';
import { HttpResourceDemo } from '../http-resource-demo/http-resource-demo';
import { CsvExportService } from '../csv-export.service';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
  imports: [Resourcedemo, HttpResourceDemo],
})
export class EmployeeList implements OnInit {
  private employeeService = inject(EmployeeService);
  private csvExportService = inject(CsvExportService);
  private destroyRef = inject(DestroyRef);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);
  
  employees: Employee[] = [];
  searchTerm = '';
  readonly pageSize = 10;
  currentPage = 1;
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

  get totalPages(): number {
    return Math.ceil(this.filteredEmployees.length / this.pageSize);
  }

  get paginatedEmployees(): Employee[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return this.filteredEmployees.slice(startIndex, startIndex + this.pageSize);
  }

  onSearchChange(searchTerm: string): void {
    this.searchTerm = searchTerm;
    this.currentPage = 1;
  }

  goToPreviousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  goToNextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  ngOnInit(): void {
    this.isLoading = true;

    this.employeeService.getEmployees()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
      next: employees => {
        this.employees = employees;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      
      error: (error:HttpErrorResponse) => {
        this.errorMessage = 'Unable to load employees. Please try again later.';
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }

  exportEmployees(): void {
    if (this.employees.length === 0) {
      alert('No employees available to export.');
      return;
    }

    const employeesToExport = this.searchTerm.trim()
      ? this.filteredEmployees
      : this.employees;

    if (employeesToExport.length === 0) {
      alert('No employees match your search.');
      return;
    }

    try {
      this.csvExportService.exportEmployees(employeesToExport);
      alert('Employees exported successfully.');
    } catch (error) {
      alert('Unable to export employees. Please try again.');
    }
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
       this.employeeService.deleteEmployee(id)
         .pipe(takeUntilDestroyed(this.destroyRef))
         .subscribe({

    next: () => {
      alert('Employee deleted successfully!');

      this.employees =
        this.employees.filter(employee => employee.id !== id);
      this.currentPage = Math.min(this.currentPage, Math.max(this.totalPages, 1));
      this.cdr.markForCheck();
    },

    error: error => {
      alert('Failed to delete employee.');
    }

  });
  }
}
