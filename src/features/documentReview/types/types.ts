export interface DocumentRecord {
  id: string;
  leadId: string;
  firstName: string;
  documentType: string;
  product: string;
  uploadDate: string;
  confidence: number;
  status: 'verified' | 'pending' | 'low-confidence' | 'rejected';
}