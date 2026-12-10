// Return all active employees who belong to the IT department
// and have at least 5 years of experience.

function getActiveITEmployeesWithExperience(employees: PracticeEmployee[]): PracticeEmployee[] {
  return employees.filter(employee => 
    employee.status === 'Active' &&
    employee.department === 'IT' &&
    employee.experience >= 5
  );
}

interface PracticeEmployee {
  id: string;
  name: string;
  department: string;
  experience: number;
  status: 'Active' | 'Inactive';
}

const employees: PracticeEmployee[] = [
  {
    id: '1',
    name: 'Rahul',
    department: 'IT',
    experience: 7,
    status: 'Active'
  },
  {
    id: '2',
    name: 'Priya',
    department: 'HR',
    experience: 4,
    status: 'Active'
  },
  {
    id: '3',
    name: 'Amit',
    department: 'IT',
    experience: 8,
    status: 'Inactive'
  }
];