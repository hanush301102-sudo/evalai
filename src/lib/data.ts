import type { Proposal, User, Comment, ProposalStatus } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const userAvatars = PlaceHolderImages.filter(img => img.id.startsWith('user-avatar'));

export const users: User[] = [
  { id: 'user-1', name: 'Dr. Evelyn Reed', email: 'e.reed@university.edu', avatarUrl: userAvatars[0].imageUrl, role: 'Researcher' },
  { id: 'user-2', name: 'Dr. Ben Carter', email: 'b.carter@institute.org', avatarUrl: userAvatars[1].imageUrl, role: 'Reviewer' },
  { id: 'user-3', name: 'Admin Staff', email: 'admin@evalai.app', avatarUrl: userAvatars[2].imageUrl, role: 'Admin' },
  { id: 'user-4', name: 'Dr. Alice Johnson', email: 'a.johnson@lab.com', avatarUrl: userAvatars[3].imageUrl, role: 'Researcher' },
];

export const comments: Comment[] = [];

export const proposals: Proposal[] = [];

export const getProposals = async (): Promise<Proposal[]> => {
  return Promise.resolve(proposals);
};

export const getProposalById = async (id: string): Promise<Proposal | undefined> => {
  return Promise.resolve(proposals.find(p => p.id === id));
};
