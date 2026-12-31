import type { ReactNode } from "react";
import { cva } from "@/utils/theme";

const styles = {
  root: cva("space-y-1.5"),
  label: cva("block text-sm font-medium text-foreground"),
  required: cva("ml-0.5 text-ring"),
  optional: cva("ml-1 font-normal text-muted-foreground"),
};

interface FormFieldProps {
  children: ReactNode;
}

export function FormField({ children }: FormFieldProps) {
  return <div className={styles.root()}>{children}</div>;
}

interface FieldLabelProps {
  htmlFor: string;
  children: ReactNode;
}

export function FieldLabel({ htmlFor, children }: FieldLabelProps) {
  return (
    <label htmlFor={htmlFor} className={styles.label()}>
      {children}
    </label>
  );
}

export function RequiredMark() {
  return (
    <span className={styles.required()} aria-hidden="true">
      *
    </span>
  );
}

export function OptionalMark() {
  return <span className={styles.optional()}>(optional)</span>;
}
