import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  rightLabel?: React.ReactNode;
}

export default function Input({ label, rightLabel, className = "", ...props }: InputProps) {
  return (
    <div className="space-y-2">
      {(label || rightLabel) && (
        <div className="flex items-center justify-between">
          {label && <label className="text-sm font-semibold text-foreground/80">{label}</label>}
          {rightLabel}
        </div>
      )}
      <input
        className={`w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground transition-all focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none focus-ring ${className}`}
        {...props}
      />
    </div>
  );
}
