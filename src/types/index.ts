export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'supplier' | 'citizen' | 'controller';
  organization?: string;
  isVerified: boolean;
  createdAt: Date;
}

export interface Tender {
  id: string;
  title: string;
  reference: string;
  description: string;
  publishedBy: string;
  organization: string;
  category: string;
  estimatedValue: number;
  currency: string;
  publishDate: Date;
  closingDate: Date;
  status: 'draft' | 'published' | 'closed' | 'awarded' | 'cancelled';
  documents: Document[];
  bids: Bid[];
  language: 'fr' | 'en';
}

export interface Bid {
  id: string;
  tenderId: string;
  supplierId: string;
  supplierName: string;
  amount: number;
  currency: string;
  submittedAt: Date;
  status: 'submitted' | 'under-review' | 'accepted' | 'rejected';
  documents: Document[];
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: Date;
  uploadedBy: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'tender-published' | 'bid-received' | 'deadline-reminder' | 'status-update';
  title: string;
  message: string;
  createdAt: Date;
  read: boolean;
}