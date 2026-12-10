
import { Routes } from '@angular/router';
import { Employee } from './employee';
import { EmployeeList } from './employee-list/employee-list';
import { AddEmployee } from './add-employee/add-employee';
import { EditEmployee } from './edit-employee/edit-employee';
import { EmployeeDetails } from './employee-details/employee-details';
import { Dashboard } from './dashboard/dashboard';

export const employeeRoutes: Routes = [
  {
    path: '',
    component: Employee,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard',
      },
      {
        path: 'dashboard',
        component: Dashboard,
      },
      {
        path: 'list',
        component: EmployeeList,
      },
      {
        path: 'add',
        component: AddEmployee,
      },
      {
        path: 'edit/:id',
        component: EditEmployee,
      },
      {
        path: ':id',
        component: EmployeeDetails,
      },
    ],
  },
];
