import { Component, signal } from '@angular/core';
import { email, form, required ,  FormField,
} from '@angular/forms/signals';

@Component({
  imports: [FormField],
  selector: 'app-signal-forms-demo',
  styleUrl: './signal-forms-demo.css',
  templateUrl: './signal-forms-demo.html',
})
export class SignalFormsDemo {
  employeeModel = signal({
    name: '',
    email: '',
     skills: ['Angular']

  });

  employeeForm = form(this.employeeModel,path =>{
    required(path.name);
    required(path.email);
    email(path.email);
  })

  //write method to submit the form and log the employeeModel value to the console
  submitForm() {
 if (this.employeeForm().invalid()) {
    console.log('Please correct the form errors.');
    return;
  }

  console.log('Employee data:', this.employeeModel());
  }

    addSkill(): void {
    this.employeeModel.update(employee => ({
      ...employee,
      skills: [...employee.skills, '']
    }));
  }

  removeSkill(index: number): void {
    this.employeeModel.update(employee => ({
      ...employee,
      skills: employee.skills.filter((_, i) => i !== index)
    }));
  }
}
