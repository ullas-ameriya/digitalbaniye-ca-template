import {
  useEffect,
  useState,
} from "react";

export function useAutoModal(
  delay = 10000
) {
  const [open, setOpen] =
    useState(false);

  useEffect(() => {
    const dismissed =
      localStorage.getItem(
        "auto-modal-dismissed"
      );

    if (dismissed) {
      return;
    }

    const timer = setTimeout(() => {
      setOpen(true);
    }, delay);

    return () =>
      clearTimeout(timer);
  }, [delay]);

  function closeModal() {
    setOpen(false);

    localStorage.setItem(
      "auto-modal-dismissed",
      "true"
    );
  }

  return {
    open,
    setOpen,
    closeModal,
  };
}