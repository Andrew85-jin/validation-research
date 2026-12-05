import type { Candidate } from "../types/candidate";

import "../styles/CandidateList.css";

interface CandidateListProps {
  candidates: Candidate[];
  onDelete: (id: number) => void;
  onEdit: (candidate: Candidate) => void;
}

function CandidateList({ candidates, onDelete, onEdit }: CandidateListProps) {
  if (candidates.length === 0) {
    return <p className="empty-message">No candidates found.</p>;
  }

  return (
    <div className="candidate-list">
      {candidates.map((candidate) => (
        <div className="candidate-card" key={candidate.id}>
          <div>
            <h3>
              {candidate.firstName} {candidate.lastName}
            </h3>
            <p>Email: {candidate.email}</p>
            <p>Phone: {candidate.phone || "Not specified"}</p>
          </div>

          <button onClick={() => onEdit(candidate)}>Edit</button>

          <button onClick={() => onDelete(candidate.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default CandidateList;
