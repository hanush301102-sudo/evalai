
'use client';

import type { Proposal, User, Comment } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const userAvatars = PlaceHolderImages.filter(img => img.id.startsWith('user-avatar'));

const allUsers: User[] = [
  { id: 'user-1', name: 'Dr. Evelyn Reed', email: 'e.reed@university.edu', avatarUrl: userAvatars[0].imageUrl, role: 'Researcher' },
  { id: 'user-2', name: 'Dr. Ben Carter', email: 'b.carter@institute.org', avatarUrl: userAvatars[1].imageUrl, role: 'Reviewer' },
  { id: 'user-3', name: 'Admin Staff', email: 'admin@evalai.app', avatarUrl: userAvatars[2].imageUrl, role: 'Admin' },
  { id: 'user-4', name: 'Dr. Alice Johnson', email: 'a.johnson@lab.com', avatarUrl: userAvatars[3].imageUrl, role: 'Researcher' },
];

export const users = (): User[] => {
    return allUsers;
}


export const comments: Comment[] = [];

// Helper to get proposals from localStorage
const getProposalsFromStorage = (): Proposal[] => {
  if (typeof window === 'undefined') {
    return [];
  }
  const storedProposals = localStorage.getItem('proposals');
  return storedProposals ? JSON.parse(storedProposals) : [];
};

// Helper to save proposals to localStorage
export const saveProposals = (proposals: Proposal[]): void => {
    if (typeof window === 'undefined') {
        return;
    }
    localStorage.setItem('proposals', JSON.stringify(proposals));
}


export const getProposals = async (): Promise<Proposal[]> => {
  return Promise.resolve(getProposalsFromStorage());
};

export const getProposalById = async (id: string): Promise<Proposal | undefined> => {
  const proposals = getProposalsFromStorage();
  return Promise.resolve(proposals.find(p => p.id === id));
};
