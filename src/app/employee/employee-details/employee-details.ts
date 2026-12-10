import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-employee-details',
  styleUrl: './employee-details.css',
  templateUrl: './employee-details.html',
})
export class EmployeeDetails {
    //employeeId: string | null = null;
 
   employeeDetailsId: string | null = null;

  private route = inject(ActivatedRoute);
    private cdr = inject(ChangeDetectorRef);


  constructor() {

    this.route.paramMap.subscribe(params => {

      this.employeeDetailsId = params.get('id');

      

    });

  }
 

}
