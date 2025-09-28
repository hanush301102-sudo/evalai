export type ProposalStatus = 'Submitted' | 'Under Review' | 'Revision Requested' | 'Approved' | 'Rejected';

export type Evaluation = {
  noveltyScore: number;
  technicalFeasibilityScore: number;
  financialComplianceScore: number;
  reasoning: string;
  explanations?: {
    noveltyExplanation: string;
    technicalFeasibilityExplanation: string;
    financialComplianceExplanation: string;
  } | null;
};

export type Comment = {
  id: string;
  reviewer: {
    id: string;
    name: string;
    avatarUrl: string;
  };
  comment: string;
  createdAt: string;
};

export type ProposalVersion = {
  version: number;
  submittedAt: string;
  fileUrl: string;
  evaluation: Evaluation | null;
};

export type Proposal = {
  id: string;
  title: string;
  abstract: string;
  keywords: string[];
  budget: number;
  status: ProposalStatus;
  submittedAt: string;
  submittedBy: string;
  versions: ProposalVersion[];
  comments: Comment[];
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: 'Researcher' | 'Reviewer' | 'Admin';
};

export type Message = {
    role: 'user' | 'model';
    content: string;
};
