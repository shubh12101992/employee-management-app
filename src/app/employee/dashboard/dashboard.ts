import { Component, computed, inject, OnInit, signal,effect, linkedSignal ,ChangeDetectorRef} from '@angular/core';
import { EmployeeService } from '../../employee';
import { Employee } from '../../employee.model';
import { EmployyCard } from '../employy-card/employy-card';
//import AI summery component
import { AiSummery } from '../ai-summery/ai-summery';
@Component({
  imports: [EmployyCard, AiSummery],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard  implements OnInit{
  employeeCount = signal(5);
   private employeeService = inject(EmployeeService);
   private cdr = inject(ChangeDetectorRef);
  employees =  signal<Employee[]>([]);
  selectedDepartment = signal('All');

  activeEmployees = computed(()=> this.employees().filter(
      employee => employee.status === 'Active'
    ))

  activeEmployeeCount = computed(()=>{
    return this.activeEmployees().length
  })

  totalEmployeeCount = computed(()=>{
    return this.employees().length;
  })

  inactiveEmployeeCount = computed(() =>
  this.employees().filter(
    employee => employee.status !== 'Active'
  ).length
);

// add function for markForCheck and detectChanges
  markForCheck(){
    this.cdr.markForCheck();
  }

  detectChanges(){
    this.cdr.detectChanges();
  }

  detachDashboard(): void {
  this.cdr.detach();
}

reattachDashboard(): void {
  this.cdr.reattach();
}

refreshDashboardNow(): void {
  this.cdr.detectChanges();
}
departments = computed(() => [
  ...new Set(
    this.employees().map(
      employee => employee.professionalDetails.department
    )
  )
]);

filteredEmployees = computed(() => {
  const employees = this.employees();
  const department = this.selectedDepartment();

  if (department === 'All') {
    return employees;
  }

  return employees.filter(
    employee =>
      employee.professionalDetails.department === department
  );
});



selectedEmployeeId = linkedSignal<Employee['id'] | null>(() =>
  this.filteredEmployees()[0]?.id ?? null
);

selectedEmployee = computed(() =>
  this.employees().find(
    employee => employee.id === this.selectedEmployeeId()
  ) ?? null
);
  constructor(){
    effect(()=>{
      console.log("acive employee count is:",this.activeEmployeeCount())
    })
  }

  ngOnInit(): void {
    
    //console.log("activeEmployeeCount",this.activeEmployeeCount())
      this.employeeService.getEmployees().subscribe({
        next:(employees)=>{
          this.employees.set(employees)
        },
        error:(error)=>{
          console.error(error)
        }
      })
  }

  
updateEmployeeStatus(
  id: Employee['id'],
  status: Employee['status']
): void {
  this.employees.update(employees =>
    employees.map(employee =>
      employee.id === id
        ? { ...employee, status }
        : employee
    )
  );
}

updateEmployeeDepartment(): void {
  this.employees.update(employees =>
    employees.map(employee =>
      employee.id === '101'
        ? {
            ...employee,
            professionalDetails: {
              ...employee.professionalDetails,
              department: 'HR'
            }
          }
        : employee
    )
  );
}

  addEmployee(){
    this.employeeCount.update(count=>count+1)
  }

  resetCount(){
    this.employeeCount.set(2);
  }
  // Create a method to decrease employee count
  removeEmployee(){
    this.employeeCount.update(count=>count-1)
  }
  onEditEmployee(employee: Employee){
   console.log("Editing employee:", employee);
     this.selectedEmployeeId.set(employee.id);

  }
}
