import { httpResource } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { Employee } from '../../employee.model';

@Component({
  imports: [],
  selector: 'app-http-resource-demo',
  styleUrl: './http-resource-demo.css',
  templateUrl: './http-resource-demo.html',
})
export class HttpResourceDemo {
  employeeId = signal(101);

  employee = httpResource<Employee>(() =>
    `http://localhost:3000/employees/${this.employeeId()}`
  );

  constructor() {
    console.log('employeeId signal:', this.employeeId());
  }
}
