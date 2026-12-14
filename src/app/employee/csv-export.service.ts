import { Injectable } from '@angular/core';
import { Employee } from '../employee.model';

@Injectable({ providedIn: 'root' })
export class CsvExportService {
  exportEmployees(employees: Employee[]): void {
    if (employees.length === 0) {
      throw new Error('Cannot export employees: no employee records to export.');
    }

    const header = ['Name', 'Email', 'Department', 'Status'];
    const rows = employees.map(employee =>
      [
        this.toCsvValue(employee?.personalDetails?.name),
        this.toCsvValue(employee?.personalDetails?.email),
        this.toCsvValue(employee?.professionalDetails?.department),
        this.toCsvValue(employee?.status),
      ].join(','),
    );
    const csv = [header.join(','), ...rows].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });

    let downloadUrl: string | undefined;
    let anchor: HTMLAnchorElement | undefined;

    try {
      downloadUrl = URL.createObjectURL(blob);
      anchor = document.createElement('a');
      anchor.href = downloadUrl;
      anchor.download = 'employees.csv';
      anchor.style.display = 'none';
      document.body.appendChild(anchor);
      anchor.click();
    } finally {
      try {
        anchor?.remove();
      } finally {
        if (downloadUrl) {
          URL.revokeObjectURL(downloadUrl);
        }
      }
    }
  }

  private toCsvValue(value: string | null | undefined): string {
    let safeValue = value ?? '';

    // Prefix formula-like cells so spreadsheet applications treat them as text.
    if (/^[\s\u0000-\u001f]*[=+\-@]/.test(safeValue)) {
      safeValue = `'${safeValue}`;
    }

    if (/[",\r\n]/.test(safeValue)) {
      return `"${safeValue.replace(/"/g, '""')}"`;
    }

    return safeValue;
  }
}
