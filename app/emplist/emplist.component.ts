import { Component } from '@angular/core';

export interface Employee {
  empNo: string;
  fullName: string;
  gender: 'Male' | 'Female' | 'Other';
  email: string;
  status: 'Active' | 'Inactive' | 'On Leave';
  salary: number;
}

@Component({
  selector: 'app-emplist',
  templateUrl: './emplist.component.html',
  styleUrls: ['./emplist.component.css']
})
export class EmplistComponent {
  // sample employees
  employees: Employee[] = [
    { empNo: 'EMP001', fullName: 'Ana Reyes', gender: 'Female', email: 'ana.reyes@sunpaws.ph', status: 'Active', salary: 22000 },
    { empNo: 'EMP002', fullName: 'Mark Santos', gender: 'Male', email: 'mark.santos@sunpaws.ph', status: 'On Leave', salary: 18000 },
    { empNo: 'EMP003', fullName: 'Maya Cruz', gender: 'Female', email: 'maya.cruz@sunpaws.ph', status: 'Active', salary: 25000 },
    { empNo: 'EMP004', fullName: 'Jun Dela', gender: 'Male', email: 'jun.dela@sunpaws.ph', status: 'Inactive', salary: 15000 }
  ];

  // simple filter toggles to demonstrate *ngIf inside template
  showActiveOnly = false;
  minSalary: number | null = null;

  toggleActive() {
    this.showActiveOnly = !this.showActiveOnly;
  }

  // small helper used in template
  salaryBadge(s: number) {
    if (s >= 23000) return 'High';
    if (s >= 18000) return 'Medium';
    return 'Low';
  }
}
