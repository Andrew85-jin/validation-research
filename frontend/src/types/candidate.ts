export interface Candidate {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  createdAt: string;
}

export interface CreateCandidate {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
}
