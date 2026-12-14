import { TestBed } from '@angular/core/testing';
import { Employee } from '../employee.model';
import { CsvExportService } from './csv-export.service';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('CsvExportService', () => {
  let service: CsvExportService;
  let createObjectURL: ReturnType<typeof vi.fn>;
  let revokeObjectURL: ReturnType<typeof vi.fn>;
  let downloadedBlob: Blob | undefined;

  const employee: Employee = {
    id: '1',
    employeeType: 'Permanent',
    status: 'Active',
    personalDetails: {
      name: 'Rahul Sharma',
      email: 'rahul@gmail.com',
    },
    professionalDetails: {
      role: 'Frontend Developer',
      experience: 5,
      department: 'IT',
      minExperience: 3,
      maxExperience: 7,
    },
    address: {
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411001',
    },
    skills: ['Angular'],
    dynamicDetails: {},
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CsvExportService],
    });
    service = TestBed.inject(CsvExportService);

    createObjectURL = vi.fn((blob: Blob) => {
      downloadedBlob = blob;
      return 'blob:employees';
    });
    revokeObjectURL = vi.fn();
    downloadedBlob = undefined;

    vi.stubGlobal('URL', { createObjectURL, revokeObjectURL });
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(
      function (this: HTMLAnchorElement) {},
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  async function getCsv(): Promise<string> {
    if (!downloadedBlob) {
      throw new Error('CSV Blob was not created.');
    }

    return downloadedBlob.text();
  }

  it('should create a downloadable UTF-8 CSV with headers and employee fields', async () => {
    let downloadAnchor: HTMLAnchorElement | undefined;
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(
      function (this: HTMLAnchorElement) {
        downloadAnchor = this;
      },
    );

    service.exportEmployees([employee]);

    expect(await getCsv()).toBe(
      'Name,Email,Department,Status\r\nRahul Sharma,rahul@gmail.com,IT,Active',
    );
    expect(downloadedBlob?.type).toBe('text/csv;charset=utf-8');
    expect(createObjectURL).toHaveBeenCalledWith(downloadedBlob);
    expect(downloadAnchor?.download).toBe('employees.csv');
    expect(downloadAnchor?.href).toBe('blob:employees');
    expect(downloadAnchor?.isConnected).toBe(false);
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:employees');
  });

  it('should quote and escape values containing commas, quotes, and line breaks', async () => {
    const employeeWithCsvCharacters: Employee = {
      ...employee,
      personalDetails: {
        name: 'Rahul, "RJ"\nSharma',
        email: 'rahul@example.com',
      },
      professionalDetails: {
        ...employee.professionalDetails,
        department: 'IT, "Platform"\r\nTeam',
      },
    };

    service.exportEmployees([employeeWithCsvCharacters]);

    expect(await getCsv()).toBe(
      'Name,Email,Department,Status\r\n"Rahul, ""RJ""\nSharma",rahul@example.com,"IT, ""Platform""\r\nTeam",Active',
    );
  });

  it('should export an empty value when department is missing', async () => {
    const employeeWithoutDepartment = JSON.parse(
      JSON.stringify(employee),
    ) as Employee;
    delete (
      employeeWithoutDepartment.professionalDetails as Partial<
        Employee['professionalDetails']
      >
    ).department;

    service.exportEmployees([employeeWithoutDepartment]);

    expect(await getCsv()).toBe(
      'Name,Email,Department,Status\r\nRahul Sharma,rahul@gmail.com,,Active',
    );
  });

  it('should prefix formula-like values with an apostrophe', async () => {
    const formulaLikeEmployee: Employee = {
      ...employee,
      personalDetails: {
        name: '=1+1',
        email: '+1',
      },
      professionalDetails: {
        ...employee.professionalDetails,
        department: '-1',
      },
      status: '@1' as Employee['status'],
    };

    service.exportEmployees([formulaLikeEmployee]);

    expect(await getCsv()).toBe(
      "Name,Email,Department,Status\r\n'=1+1,'+1,'-1,'@1",
    );
  });

  it('should also protect formula-like values after leading whitespace', async () => {
    const formulaLikeEmployee: Employee = {
      ...employee,
      personalDetails: {
        ...employee.personalDetails,
        name: '\t=1+1',
      },
    };

    service.exportEmployees([formulaLikeEmployee]);

    expect(await getCsv()).toContain("\r\n'\t=1+1,");
  });

  it('should throw a clear error and skip download for an empty employee list', () => {
    expect(() => service.exportEmployees([])).toThrowError(
      'Cannot export employees: no employee records to export.',
    );
    expect(createObjectURL).not.toHaveBeenCalled();
    expect(revokeObjectURL).not.toHaveBeenCalled();
    expect(HTMLAnchorElement.prototype.click).not.toHaveBeenCalled();
  });

  it('should clean up the anchor and object URL when the download click fails', () => {
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(
      function (this: HTMLAnchorElement) {
        throw new Error('Download failed');
      },
    );

    expect(() => service.exportEmployees([employee])).toThrowError(
      'Download failed',
    );
    expect(document.querySelector('a')).toBeNull();
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:employees');
  });
});
