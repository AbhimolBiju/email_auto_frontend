import type { DocumentRecord } from "../types/types";

export const MOCK_DATA: DocumentRecord[] = [
  { id: 'DOC-0001', leadId: 'LD-0001', firstName: 'Saud Ismail', documentType: 'Trade License', product: 'Group Medical', uploadDate: '2024-11-22 10:45', confidence: 98, status: 'verified' },
  { id: 'DOC-0002', leadId: 'LD-0002', firstName: 'Mohd. Imran', documentType: 'MOL Certificate', product: 'Group Medical', uploadDate: '2024-11-22 10:45', confidence: 72, status: 'low-confidence' },
  { id: 'DOC-0003', leadId: 'LD-0003', firstName: 'Mustafa Saify', documentType: 'Emirates ID', product: 'Individual Medical', uploadDate: '2024-11-22 10:45', confidence: 95, status: 'verified' },
  { id: 'DOC-0004', leadId: 'LD-0004', firstName: 'Manish Kumar', documentType: 'Fleet List', product: 'Fleet Motor', uploadDate: '2024-11-22 10:45', confidence: 88, status: 'pending' },
  { id: 'DOC-0005', leadId: 'LD-0005', firstName: 'Ahmed Khan', documentType: 'MOL Certificate', product: 'Group Medical', uploadDate: '2024-11-22 10:45', confidence: 65, status: 'rejected' },
  { id: 'DOC-0006', leadId: 'LD-0006', firstName: 'Sarah Jenkins', documentType: 'Trade License', product: 'Corporate', uploadDate: '2024-11-23 09:15', confidence: 92, status: 'verified' },
  { id: 'DOC-0007', leadId: 'LD-0007', firstName: 'Rajiv Mehta', documentType: 'Emirates ID', product: 'Home Insurance', uploadDate: '2024-11-23 11:30', confidence: 81, status: 'pending' },
  { id: 'DOC-0008', leadId: 'LD-0008', firstName: 'Fatima Al-Sayed', documentType: 'MOL Certificate', product: 'Group Medical', uploadDate: '2024-11-23 14:00', confidence: 77, status: 'low-confidence' },
];
