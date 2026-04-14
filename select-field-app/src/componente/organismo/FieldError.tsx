import type { FieldErrorProps } from "./types";

export function FieldError({
  message,
  className = "text-sm text-rose-500",
}: FieldErrorProps) {
  if (!message) return null;

  return <p className={className}>{message}</p>;
}
