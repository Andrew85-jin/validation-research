
import type { Candidate, CreateCandidate } from "../types/candidate";

const API_URL = "http://localhost:3000/candidates";

async function request<T>(
  url: string,
  errorMessage: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(errorMessage);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const candidateService = {
  getAll(): Promise<Candidate[]> {
    return request<Candidate[]>(
      API_URL,
      "Failed to fetch candidates",
    );
  },

  create(data: CreateCandidate): Promise<Candidate> {
    return request<Candidate>(
      API_URL,
      "Failed to create candidate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );
  },

  update(id: number, data: CreateCandidate): Promise<Candidate> {
    return request<Candidate>(
      `${API_URL}/${id}`,
      "Failed to update candidate",
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );
  },

  delete(id: number): Promise<void> {
    return request<void>(
      `${API_URL}/${id}`,
      "Failed to delete candidate",
      {
        method: "DELETE",
      },
    );
  },
};
