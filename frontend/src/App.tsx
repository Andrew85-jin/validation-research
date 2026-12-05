
import { useEffect, useMemo, useState } from "react";

import CandidateForm from "./components/CandidateForm";
import CandidateList from "./components/CandidateList";
import { candidateService } from "./services/candidate.service";

import type { Candidate } from "./types/candidate";
import type { CandidateFormData } from "./schemas/candidate.schema";

import "./App.css";

function normalizeCandidateData(
  data: CandidateFormData,
): CandidateFormData {
  return {
    ...data,
    phone: data.phone?.trim() || undefined,
  };
}

function App() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [editingCandidate, setEditingCandidate] =
    useState<Candidate | null>(null);

  const initialData = useMemo(() => {
    if (!editingCandidate) {
      return undefined;
    }

    return {
      firstName: editingCandidate.firstName,
      lastName: editingCandidate.lastName,
      email: editingCandidate.email,
      phone: editingCandidate.phone ?? "",
    };
  }, [editingCandidate]);

  useEffect(() => {
    let ignore = false;

    const fetchCandidates = async () => {
      try {
        const data = await candidateService.getAll();

        if (!ignore) {
          setCandidates(data);
        }
      } catch {
        if (!ignore) {
          setError("Failed to load candidates");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    void fetchCandidates();

    return () => {
      ignore = true;
    };
  }, []);

  const executeAction = async <T,>(
    action: () => Promise<T>,
    errorMessage: string,
    onSuccess: (result: T) => void,
  ): Promise<void> => {
    setError(null);

    try {
      const result = await action();
      onSuccess(result);
    } catch {
      setError(errorMessage);
    }
  };

  const handleCreate = async (data: CandidateFormData) => {
    await executeAction(
      () => candidateService.create(normalizeCandidateData(data)),
      "Failed to create candidate. Check the email for duplicates.",
      (newCandidate) => {
        setCandidates((prev) => [...prev, newCandidate]);
      },
    );
  };

  const handleUpdate = async (data: CandidateFormData) => {
    if (!editingCandidate) {
      return;
    }

    await executeAction(
      () =>
        candidateService.update(
          editingCandidate.id,
          normalizeCandidateData(data),
        ),
      "Failed to update candidate. Check the email for duplicates.",
      (updatedCandidate) => {
        setCandidates((prev) =>
          prev.map((candidate) =>
            candidate.id === updatedCandidate.id
              ? updatedCandidate
              : candidate,
          ),
        );

        setEditingCandidate(null);
      },
    );
  };

  const handleDelete = async (id: number) => {
    await executeAction(
      () => candidateService.delete(id),
      "Failed to delete candidate",
      () => {
        setCandidates((prev) =>
          prev.filter((candidate) => candidate.id !== id),
        );
      },
    );
  };

  const handleCancelEdit = () => {
    setEditingCandidate(null);
  };

  return (
    <main className="app">
      <h1>Candidate Management</h1>

      <section>
        <h2>{editingCandidate ? "Edit candidate" : "Add candidate"}</h2>

        <CandidateForm
          onSubmit={editingCandidate ? handleUpdate : handleCreate}
          initialData={initialData}
          onCancel={editingCandidate ? handleCancelEdit : undefined}
        />
      </section>

      <section>
        <h2>Candidate list</h2>

        {error && <p className="error-message">{error}</p>}

        {isLoading ? (
          <p>Loading candidates...</p>
        ) : (
          <CandidateList
            candidates={candidates}
            onDelete={handleDelete}
            onEdit={setEditingCandidate}
          />
        )}
      </section>
    </main>
  );
}

export default App;
