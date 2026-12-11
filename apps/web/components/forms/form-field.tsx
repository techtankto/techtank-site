import type { ReactNode } from "react";
import { cn, cva } from "@/utils/theme";

const styles = {
  root: cva("space-y-1.5"),
  label: cva("block text-sm font-medium text-foreground"),
  required: cva("ml-0.5 text-ring"),
  optional: cva("ml-1 font-normal text-muted-foreground"),
  hint: cva("text-xs text-muted-foreground"),
};

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  className?: string;
  children: ReactNode;
}

export function FormField({
  id,
  label,
  required = false,
  optional = false,
  hint,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn(styles.root(), className)}>
      <label htmlFor={id} className={styles.label()}>
        {label}
        {required && (
          <span className={styles.required()} aria-hidden="true">
            *
          </span>
        )}
        {optional && <span className={styles.optional()}>(optional)</span>}
      </label>
      {children}
      {hint && <p className={styles.hint()}>{hint}</p>}
    </div>
  );
}
