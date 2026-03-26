import type { DocumentTask } from "../types";

export const MOCK_DATA: DocumentTask[] = [
  { id: 'DOC-0001', leadId: 'LD-0001', firstName: 'Saud Ismail', documentType: 'Trade License', product: 'Group Medical', uploadDate: '2024-11-22 10:45', confidence: 98, status: 'verified' },
  { id: 'DOC-0002', leadId: 'LD-0002', firstName: 'Mohd. Imran', documentType: 'MOL Certificate', product: 'Group Medical', uploadDate: '2024-11-22 10:45', confidence: 72, status: 'low-confidence' },
  { id: 'DOC-0003', leadId: 'LD-0003', firstName: 'Mustafa Saify', documentType: 'Emirates ID', product: 'Individual Medical', uploadDate: '2024-11-22 10:45', confidence: 95, status: 'verified' },
  { id: 'DOC-0004', leadId: 'LD-0004', firstName: 'Manish Kumar', documentType: 'Fleet List', product: 'Fleet Motor', uploadDate: '2024-11-22 10:45', confidence: 88, status: 'pending' },
  { id: 'DOC-0005', leadId: 'LD-0005', firstName: 'Mohd. Imran', documentType: 'MOL Certificate', product: 'Group Medical', uploadDate: '2024-11-22 10:45', confidence: 65, status: 'rejected' },
];