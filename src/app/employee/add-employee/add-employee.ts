import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { EmployeeService } from '../../employee';
import { Employee } from '../../employee.model';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-add-employee',
  styleUrl: './add-employee.css',
  templateUrl: './add-employee.html',
})
export class AddEmployee {

  private fb = new FormBuilder();
  private employeeService = inject(EmployeeService)
  private router = inject(Router);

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


  // =========================
  // Skills FormArray
  // =========================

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


  // =========================
  // Dynamic Employee Type
  // =========================

  addEmployeeTypeControl(type: string) {

    if (type === 'Developer') {

      if (
        !this.employeeForm.controls.dynamicDetails
          .contains('programmingLanguage')
      ) {

        this.employeeForm.controls.dynamicDetails.addControl(
          'programmingLanguage',
          this.fb.control('', Validators.required)
        );
      }

    }
  }


  get programmingLanguage(): FormControl | null {

    return this.employeeForm.controls.dynamicDetails.get(
      'programmingLanguage'
    ) as FormControl | null;
  }


  // =========================
  // Form Submission
  // =========================

  onSubmit() {

    if (this.employeeForm.invalid) {

      // Show all validation errors
      this.employeeForm.markAllAsTouched();

      return;
    }
const employeeData = {
  ...this.employeeForm.getRawValue(),
  status: 'Active'
} as Omit<Employee, 'id'>;

 this.employeeService.addEmployee(employeeData).subscribe({
  next: response => {
     alert('Employee added successfully!');
  this.router.navigate(['/employess/list']);
  },
  error: error => {
    console.error('Failed to add employee:', error);
  }
});

  }



}


// =========================
// Custom Validator
// =========================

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


// =========================
// Cross-field Validator
// =========================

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