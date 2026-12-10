import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable ,retry,timer} from 'rxjs';
import { API_URL } from './app.token';
import { Employee } from './employee.model';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private http = inject(HttpClient);
  private apiUrl = inject(API_URL);

getEmployees(): Observable<Employee[]> {
  return this.http.get<Employee[]>(this.apiUrl).pipe(
    retry({
      count: 2,
      delay: (error) => {

        if (
          error.status === 401 ||
          error.status === 403 ||
          error.status === 404
        ) {
          throw error;
        }

        return timer(1000);
      }
    })
  );
}


addEmployee(employee: Omit<Employee, 'id'>): Observable<Employee> {
  return this.http.post<Employee>(this.apiUrl, employee);
}

getEmployeeById(id: string): Observable<Employee> {
  return this.http.get<Employee>(`${this.apiUrl}/${id}`);
}

updateEmployee(
  id: string,
  employee: Employee
): Observable<Employee> {
  return this.http.put<Employee>(
    `${this.apiUrl}/${id}`,
    employee
  );
  
}

deleteEmployee(id: string): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${id}`);
}
}
