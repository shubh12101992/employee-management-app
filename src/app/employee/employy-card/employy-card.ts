import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { Employee } from '../../employee.model';

@Component({
  imports: [],
  selector: 'app-employy-card',
  styleUrl: './employy-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './employy-card.html',
})
export class EmployyCard {
    employee = input.required<Employee>()
    edit = output<Employee>();
   selectedId = model<Employee['id'] | null>(null);

    selectEmployee(): void {
    this.selectedId.set(this.employee().id);
  }
}
