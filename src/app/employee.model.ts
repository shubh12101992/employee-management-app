export interface Employee {
  id: string;
  employeeType: string;
status: 'Active' | 'Inactive';

  personalDetails: {
    name: string;
    email: string;
  };

  professionalDetails: {
    role: string;
    experience: number;
    department: string;
    minExperience: number;
    maxExperience: number;
  };

  address: {
    city: string;
    state: string;
    pincode: string;
  };

  skills: string[];

  dynamicDetails: {
    programmingLanguage?: string;
  };
}