import type { ReactNode } from "react";

export type SelectOption = {
  label: string;
  value: string;
};

export type FieldErrorProps = {
  message?: string;
  className?: string;
};

export type SelectFieldProps = {
  id?: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
};

export type FieldProps = {
  htmlFor?: string;
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
};

export type SectionCardProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};
