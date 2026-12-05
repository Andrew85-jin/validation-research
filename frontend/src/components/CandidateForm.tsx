
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  candidateSchema,
  type CandidateFormData,
} from "../schemas/candidate.schema";

import "../styles/CandidateForm.css";

interface CandidateFormProps {
  onSubmit: (data: CandidateFormData) => void;
  initialData?: CandidateFormData;
  onCancel?: () => void;
}

function CandidateForm({
  onSubmit,
  initialData,
  onCancel,
}: CandidateFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CandidateFormData>({
    resolver: zodResolver(candidateSchema),
    defaultValues: initialData,
  });

  useEffect(() => {
    reset(initialData);
  }, [initialData, reset]);

  return (
    <form
      className="candidate-form"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="form-field">
        <label htmlFor="firstName">First Name</label>
        <input
          id="firstName"
          {...register("firstName")}
          placeholder="First Name"
        />
        {errors.firstName?.message && (
          <p className="error">{errors.firstName.message}</p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="lastName">Last name</label>
        <input id="lastName" {...register("lastName")} />
        {errors.lastName?.message && (
          <p className="error">{errors.lastName.message}</p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" {...register("email")} />
        {errors.email?.message && (
          <p className="error">{errors.email.message}</p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="phone">Phone</label>
        <input id="phone" type="tel" {...register("phone")} />
        {errors.phone?.message && (
          <p className="error">{errors.phone.message}</p>
        )}
      </div>

      <button type="submit">
        {initialData ? "Save changes" : "Create candidate"}
      </button>

      {onCancel && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default CandidateForm;
