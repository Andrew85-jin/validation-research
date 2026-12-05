import type { Candidate, CreateCandidate } from "../types/candidate";

const API_URL = "http://localhost:3000/candidates";

export const candidateService = {
  async getAll(): Promise<Candidate[]> {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Failed to fetch candidates");
    }
    return response.json();
  },

  async create(data: CreateCandidate): Promise<Candidate> {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error("Failed to create candidate");
    }
    return response.json();
  },

  async update(id: number, data: CreateCandidate): Promise<Candidate> {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Failed to update candidate");
    }

    return response.json();
  },

  async delete(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Failed to delete candidate");
    }
  },
};
