import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.html',
  styleUrl: './employee.css',
  imports: [RouterLink, RouterOutlet],
})
export class Employee {}