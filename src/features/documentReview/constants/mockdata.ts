import type { DocumentData } from "../types/types";

export const INITIAL_DOCUMENTS: DocumentData[] = [
  { id: 'DOC-0001', leadId: 'LD-0001', name: 'Saud Ismail', type: 'Trade License', product: 'Group Medical', date: '2024-11-22 10:45', confidence: 98, status: 'Verified' },
  { id: 'DOC-0002', leadId: 'LD-0002', name: 'Mohd. Imran', type: 'MOL Certificate', product: 'Group Medical', date: '2024-11-22 10:45', confidence: 72, status: 'Low-confidence' },
  { id: 'DOC-0003', leadId: 'LD-0003', name: 'Mustafa Saify', type: 'Emirates ID', product: 'Individual Medical', date: '2024-11-22 10:45', confidence: 95, status: 'Verified' },
  { id: 'DOC-0004', leadId: 'LD-0004', name: 'Manish Kumar', type: 'Fleet List', product: 'Fleet Motor', date: '2024-11-22 10:45', confidence: 88, status: 'Pending' },
  { id: 'DOC-0005', leadId: 'LD-0005', name: 'Mohd. Imran', type: 'MOL Certificate', product: 'Group Medical', date: '2024-11-22 10:45', confidence: 65, status: 'Rejected' },
  { id: 'DOC-0006', leadId: 'LD-0006', name: 'Ahmed Khan', type: 'Passport Copy', product: 'Individual Medical', date: '2024-11-22 11:00', confidence: 92, status: 'Verified' },
  { id: 'DOC-0007', leadId: 'LD-0007', name: 'Zoya Siddiqui', type: 'Visa Copy', product: 'Group Medical', date: '2024-11-22 11:15', confidence: 96, status: 'Verified' },
  { id: 'DOC-0008', leadId: 'LD-0008', name: 'Rahul Sharma', type: 'Trade License', product: 'Fleet Motor', date: '2024-11-22 11:30', confidence: 78, status: 'Low-confidence' },
  { id: 'DOC-0009', leadId: 'LD-0009', name: 'Sara Jones', type: 'MOL Certificate', product: 'Individual Medical', date: '2024-11-22 11:45', confidence: 85, status: 'Pending' },
  { id: 'DOC-0010', leadId: 'LD-0010', name: 'Omar Al-Farsi', type: 'Emirates ID', product: 'Group Medical', date: '2024-11-22 12:00', confidence: 99, status: 'Verified' },
];
