interface CardProps {
  variant?: "default" | "interactive" | "feature";
  className?: string;
  children: React.ReactNode;
}

const variantClasses = {
  default: "rounded-2xl border border-border p-6",
  interactive:
    "rounded-2xl border border-border p-6 transition-all hover:translate-y-[-2px] hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 active:scale-[0.98]",
  feature:
    "rounded-3xl border-2 border-border p-8 transition-all hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 gradient-border",
} as const;

export default function Card({ variant = "default", className = "", children }: CardProps) {
  return (
    <div className={`bg-background ${variantClasses[variant]} ${className}`}>
      {children}
    </div>
  );
}
