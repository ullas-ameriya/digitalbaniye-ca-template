import {
  useState,
} from "react";

import {
  toast,
} from "sonner";

export function useFormSubmission<
  T
>(
  submitFn: (
    payload: T
  ) => Promise<unknown>
) {
  const [loading, setLoading] =
    useState(false);

  async function handleSubmit(
    payload: T
  ) {
    try {
      setLoading(true);

      await submitFn(payload);

      toast.success(
        "Submitted successfully"
      );
    } catch {
      toast.error(
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return {
    loading,
    handleSubmit,
  };
}