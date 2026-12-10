import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../employee';
import { Employee } from '../../employee.model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-edit-employee',
  styleUrl: './edit-employee.css',
  templateUrl: './edit-employee.html',
})
export class EditEmployee implements OnInit{
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);
  private employeeServive = inject(EmployeeService)
  private router = inject(Router);
  
employeeId = '';

employeeForm = this.fb.group({

    employeeType: new FormControl('', Validators.required),

    personalDetails: this.fb.group({
      name: ['', [Validators.required, noNumberValidators]],
      email: ['', [Validators.required, Validators.email]]
    }),

    professionalDetails: this.fb.group(
      {
        role: ['', Validators.required],
        experience: [0, [Validators.required, Validators.min(1)]],
        department: ['', Validators.required],
        minExperience: [0, [Validators.required, Validators.min(0)]],
        maxExperience: [0, [Validators.required, Validators.min(0)]]
      },
      {
        validators: experienceRangeValidator
      }
    ),

    address: this.fb.group({
      city: ['', Validators.required],
      state: ['', Validators.required],
      pincode: ['', Validators.required]
    }),

    skills: this.fb.array([]),

    dynamicDetails: this.fb.record({})
  });


  get skills() {
    return this.employeeForm.get('skills') as FormArray;
  }


  addskills() {
    this.skills.push(
      this.fb.control('', Validators.required)
    );
  }


  removeSkill(index: number) {
    this.skills.removeAt(index);
  }


  get programmingLanguage(): FormControl | null {
    return this.employeeForm.controls.dynamicDetails.get(
      'programmingLanguage'
    ) as FormControl | null;
  }

ngOnInit(): void {
  this.employeeId = this.route.snapshot.paramMap.get('id') ?? '';

  console.log('Employee ID:', this.employeeId);
   this.employeeServive.getEmployeeById(this.employeeId).subscribe({
    next: employee => {
      console.log('Employee:', employee);
      this.employeeForm.patchValue(employee)
       this.skills.clear();

  employee.skills.forEach(skill => {
    this.skills.push(
      this.fb.control(skill, Validators.required)
    );

    if (employee.employeeType === 'Developer') {

  this.employeeForm.controls.dynamicDetails.addControl(
    'programmingLanguage',
    this.fb.control(
      employee.dynamicDetails.programmingLanguage ?? '',
      Validators.required
    )
  );

}
  });
    },
    error: error => {
      console.error('Failed to load employee:', error);
    }
  });
}

onSubmit() {

  if (this.employeeForm.invalid) {
    this.employeeForm.markAllAsTouched();
    return;
  }

  const employeeData = {
    ...this.employeeForm.getRawValue(),
    id: this.employeeId,
    status: 'Active'
  } as Employee;

  this.employeeServive.updateEmployee(
    this.employeeId,
    employeeData
  ).subscribe({

    next: response => {
      console.log('Employee updated:', response);

      alert('Employee updated successfully!');

      this.router.navigate(['/employess/list']);
    },

    error: error => {
      console.error('Failed to update employee:', error);
    }

  });
}
}


export function noNumberValidators(
  control: AbstractControl
): ValidationErrors | null {

  const value = control.value;

  if (/[0-9]/.test(value)) {
    return {
      noNumbers: true
    };
  }

  return null;
}


// Cross-field Validator

export function experienceRangeValidator(
  control: AbstractControl
): ValidationErrors | null {

  const minExperience =
    control.get('minExperience')?.value;

  const maxExperience =
    control.get('maxExperience')?.value;

  if (
    minExperience != null &&
    maxExperience != null &&
    maxExperience < minExperience
  ) {

    return {
      invalidExperienceRange: true
    };
  }

  return null;
}
