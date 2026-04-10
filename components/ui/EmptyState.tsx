import Link from "next/link";

interface EmptyStateProps {
  icon: string;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export default function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <div className="flex animate-slide-up flex-col items-center justify-center rounded-3xl border-2 border-dashed border-border bg-accent/20 p-20 text-center">
      <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-background shadow-sm">
        <span className="text-3xl">{icon}</span>
      </div>
      <h3 className="text-2xl font-black text-foreground tracking-tight">{title}</h3>
      <p className="mt-4 max-w-xs text-foreground/40 font-medium">{description}</p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-8 rounded-xl bg-foreground px-6 py-3 text-sm font-bold text-background transition-transform hover:scale-105 active:scale-95 focus-ring"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
