import type { Proposal, User, Comment, ProposalStatus } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const userAvatars = PlaceHolderImages.filter(img => img.id.startsWith('user-avatar'));

export const users: User[] = [
  { id: 'user-1', name: 'Dr. Evelyn Reed', email: 'e.reed@university.edu', avatarUrl: userAvatars[0].imageUrl, role: 'Researcher' },
  { id: 'user-2', name: 'Dr. Ben Carter', email: 'b.carter@institute.org', avatarUrl: userAvatars[1].imageUrl, role: 'Reviewer' },
  { id: 'user-3', name: 'Admin Staff', email: 'admin@evalai.app', avatarUrl: userAvatars[2].imageUrl, role: 'Admin' },
  { id: 'user-4', name: 'Dr. Alice Johnson', email: 'a.johnson@lab.com', avatarUrl: userAvatars[3].imageUrl, role: 'Researcher' },
];

export const comments: Comment[] = [
  {
    id: 'comment-1',
    reviewer: { id: 'user-2', name: 'Dr. Ben Carter', avatarUrl: users[1].avatarUrl },
    comment: 'The novelty score seems a bit high. While the approach is interesting, similar work has been done in the X field. Please provide further differentiation.',
    createdAt: '2023-10-27T10:00:00Z',
  },
  {
    id: 'comment-2',
    reviewer: { id: 'user-2', name: 'Dr. Ben Carter', avatarUrl: users[1].avatarUrl },
    comment: 'Budget allocation for computational resources seems underestimated. Please review and adjust.',
    createdAt: '2023-10-27T10:05:00Z',
  },
];

const proposalStatuses: ProposalStatus[] = ['Approved', 'Revision Requested', 'Under Review', 'Submitted', 'Rejected'];

export const proposals: Proposal[] = [
  {
    id: 'PROJ-001',
    title: 'Quantum Entanglement Communication System',
    abstract: 'This project aims to develop a novel communication system leveraging quantum entanglement for secure, instantaneous data transfer over vast distances, potentially revolutionizing secure communications.',
    keywords: ['Quantum Physics', 'Communication', 'Cryptography'],
    budget: 250000,
    status: 'Approved',
    submittedAt: '2023-10-15T09:00:00Z',
    submittedBy: 'Dr. Evelyn Reed',
    versions: [
      {
        version: 1,
        submittedAt: '2023-10-15T09:00:00Z',
        fileUrl: '/placeholder.pdf',
        evaluation: {
          noveltyScore: 95,
          technicalFeasibilityScore: 78,
          financialComplianceScore: 88,
          reasoning: 'High novelty due to groundbreaking approach. Technical feasibility is a concern but achievable. Budget is well-justified.',
          explanations: null,
        },
      },
    ],
    comments: [],
  },
  {
    id: 'PROJ-002',
    title: 'AI-Powered Drug Discovery Platform',
    abstract: 'We propose an AI platform that analyzes molecular structures to predict drug efficacy and side effects, significantly accelerating the drug discovery pipeline for neurodegenerative diseases.',
    keywords: ['AI', 'Drug Discovery', 'Machine Learning'],
    budget: 150000,
    status: 'Revision Requested',
    submittedAt: '2023-10-20T14:30:00Z',
    submittedBy: 'Dr. Alice Johnson',
    versions: [
      {
        version: 1,
        submittedAt: '2023-10-20T14:30:00Z',
        fileUrl: '/placeholder.pdf',
        evaluation: {
          noveltyScore: 85,
          technicalFeasibilityScore: 92,
          financialComplianceScore: 75,
          reasoning: 'The application of AI is strong. Financial compliance needs work; some items are not clearly justified.',
          explanations: null,
        },
      },
    ],
    comments: comments,
  },
  {
    id: 'PROJ-003',
    title: 'Graphene-Based Water Filtration System',
    abstract: 'This project focuses on creating a low-cost, highly efficient water filtration system using a unique graphene membrane, aimed at providing clean drinking water in developing nations.',
    keywords: ['Graphene', 'Water Filtration', 'Materials Science'],
    budget: 75000,
    status: 'Under Review',
    submittedAt: '2023-11-01T11:00:00Z',
    submittedBy: 'Dr. Evelyn Reed',
    versions: [
      {
        version: 1,
        submittedAt: '2023-11-01T11:00:00Z',
        fileUrl: '/placeholder.pdf',
        evaluation: {
          noveltyScore: 88,
          technicalFeasibilityScore: 85,
          financialComplianceScore: 95,
          reasoning: 'Innovative use of materials with high potential impact. The budget is reasonable and compliant. Technical execution plan is solid.',
          explanations: null,
        },
      },
    ],
    comments: [],
  },
  {
    id: 'PROJ-004',
    title: 'Mycelium Networks for Bioremediation',
    abstract: 'Exploring the use of fungal mycelium networks to break down pollutants in contaminated soil, offering a natural and sustainable solution for environmental cleanup.',
    keywords: ['Bioremediation', 'Mycology', 'Environment'],
    budget: 90000,
    status: 'Submitted',
    submittedAt: '2023-11-05T16:00:00Z',
    submittedBy: 'Dr. Alice Johnson',
    versions: [
      {
        version: 1,
        submittedAt: '2023-11-05T16:00:00Z',
        fileUrl: '/placeholder.pdf',
        evaluation: null,
      },
    ],
    comments: [],
  },
  {
    id: 'PROJ-005',
    title: 'Decentralized Identity using Blockchain',
    abstract: 'A proposal to build a decentralized identity system on a public blockchain, giving individuals control over their digital identities and reducing reliance on centralized providers.',
    keywords: ['Blockchain', 'Identity', 'Security'],
    budget: 180000,
    status: 'Rejected',
    submittedAt: '2023-09-10T18:00:00Z',
    submittedBy: 'Dr. Evelyn Reed',
    versions: [
      {
        version: 1,
        submittedAt: '2023-09-10T18:00:00Z',
        fileUrl: '/placeholder.pdf',
        evaluation: {
          noveltyScore: 70,
          technicalFeasibilityScore: 65,
          financialComplianceScore: 80,
          reasoning: 'While interesting, the scalability on a public blockchain is a major concern. The proposed solution lacks a clear path to overcoming existing technical hurdles.',
          explanations: null,
        },
      },
    ],
    comments: [],
  },
];

export const getProposals = async (): Promise<Proposal[]> => {
  return Promise.resolve(proposals);
};

export const getProposalById = async (id: string): Promise<Proposal | undefined> => {
  return Promise.resolve(proposals.find(p => p.id === id));
};
