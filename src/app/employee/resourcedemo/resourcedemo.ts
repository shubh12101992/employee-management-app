import { Component, resource, signal } from '@angular/core';
import { Employee } from '../../employee.model';

@Component({
  imports: [],
  selector: 'app-resourcedemo',
  styleUrl: './resourcedemo.css',
  templateUrl: './resourcedemo.html',
})
export class Resourcedemo {
    employeeId = signal(101);

 employeeResource = resource({
    params: () => this.employeeId(),

    loader: async ({ params: id, abortSignal }) => {
      const response = await fetch(
        `http://localhost:3000/employees/${id}`,
        { signal: abortSignal }
      );

      if (!response.ok) {
        throw new Error('Failed to load employee');
      }

      return await response.json() as Employee;
    }
  });
}
