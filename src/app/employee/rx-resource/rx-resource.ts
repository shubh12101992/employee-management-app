import { Component, inject, signal } from '@angular/core';
import { EmployeeService } from '../../employee';
import { rxResource } from '@angular/core/rxjs-interop';
import { Employee } from '../../employee.model';

@Component({
  imports: [],
  selector: 'app-rx-resource',
  styleUrl: './rx-resource.css',
  templateUrl: './rx-resource.html',
})
export class RxResource {
  private employeeService = inject(EmployeeService);
  
  employeeId = signal('101');
  employee =  rxResource<Employee, string>({
    params: () => this.employeeId(),
    stream: ({ params: id }) =>
      this.employeeService.getEmployeeById(id)
  });

}
