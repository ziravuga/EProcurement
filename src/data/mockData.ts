import { Tender, Bid, Notification } from '../types';

export const mockTenders: Tender[] = [
  {
    id: '1',
    title: 'Construction of Kigali-Musanze Highway Phase II',
    reference: 'MIN/INFRA/2024/001',
    description: 'Construction and rehabilitation of 85km highway connecting Kigali to Musanze with modern infrastructure including bridges, drainage systems, and road safety features.',
    publishedBy: 'Ministry of Infrastructure',
    organization: 'Ministry of Infrastructure',
    category: 'Infrastructure & Construction',
    estimatedValue: 45000000,
    currency: 'USD',
    publishDate: new Date('2024-01-15'),
    closingDate: new Date('2024-03-15'),
    status: 'published',
    documents: [
      {
        id: '1',
        name: 'Technical Specifications.pdf',
        type: 'application/pdf',
        size: 2500000,
        uploadedAt: new Date('2024-01-15'),
        uploadedBy: 'admin'
      },
      {
        id: '2',
        name: 'Bidding Instructions.pdf',
        type: 'application/pdf',
        size: 1200000,
        uploadedAt: new Date('2024-01-15'),
        uploadedBy: 'admin'
      }
    ],
    bids: [],
    language: 'en'
  },
  {
    id: '2',
    title: 'Supply of Medical Equipment for Butaro Hospital',
    reference: 'MOH/2024/002',
    description: 'Procurement of modern medical equipment including MRI machines, CT scanners, and laboratory equipment for Butaro Hospital upgrade.',
    publishedBy: 'Ministry of Health',
    organization: 'Ministry of Health',
    category: 'Healthcare & Medical',
    estimatedValue: 2500000,
    currency: 'USD',
    publishDate: new Date('2024-01-20'),
    closingDate: new Date('2024-02-28'),
    status: 'published',
    documents: [
      {
        id: '3',
        name: 'Equipment Specifications.pdf',
        type: 'application/pdf',
        size: 1800000,
        uploadedAt: new Date('2024-01-20'),
        uploadedBy: 'admin'
      }
    ],
    bids: [],
    language: 'en'
  },
  {
    id: '3',
    title: 'Digital Government Services Platform Development',
    reference: 'MINICT/2024/003',
    description: 'Development of comprehensive digital platform for government services including citizen portal, document management, and inter-agency integration.',
    publishedBy: 'Ministry of ICT and Innovation',
    organization: 'Ministry of ICT and Innovation',
    category: 'Information Technology',
    estimatedValue: 1200000,
    currency: 'USD',
    publishDate: new Date('2024-01-25'),
    closingDate: new Date('2024-03-25'),
    status: 'published',
    documents: [
      {
        id: '4',
        name: 'System Requirements.pdf',
        type: 'application/pdf',
        size: 2200000,
        uploadedAt: new Date('2024-01-25'),
        uploadedBy: 'admin'
      }
    ],
    bids: [],
    language: 'en'
  }
];

export const mockBids: Bid[] = [
  {
    id: '1',
    tenderId: '1',
    supplierId: 'supplier1',
    supplierName: 'RwandaConstruct Ltd',
    amount: 42000000,
    currency: 'USD',
    submittedAt: new Date('2024-02-10'),
    status: 'submitted',
    documents: [
      {
        id: '5',
        name: 'Technical Proposal.pdf',
        type: 'application/pdf',
        size: 3500000,
        uploadedAt: new Date('2024-02-10'),
        uploadedBy: 'supplier1'
      }
    ]
  }
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    userId: '1',
    type: 'tender-published',
    title: 'New Tender Published',
    message: 'Construction of Kigali-Musanze Highway Phase II has been published',
    createdAt: new Date('2024-01-15'),
    read: false
  },
  {
    id: '2',
    userId: '1',
    type: 'bid-received',
    title: 'New Bid Received',
    message: 'RwandaConstruct Ltd submitted a bid for Highway project',
    createdAt: new Date('2024-02-10'),
    read: false
  }
];