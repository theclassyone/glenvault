import Link from "next/link";
import { NoiseController } from "../NoiseController";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface AppHeaderProps {
  breadcrumbs?: Breadcrumb[];
  showBackButton?: boolean;
  backHref?: string;
  rightContent?: React.ReactNode;
}

export default function AppHeader({
  breadcrumbs,
  showBackButton,
  backHref = "/dashboard",
  rightContent,
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/40 glass-heavy">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <div className="flex items-center gap-4">
          {showBackButton && (
            <Link
              href={backHref}
              className="group flex h-9 w-9 items-center justify-center rounded-xl bg-accent hover:bg-primary hover:text-white transition-all focus-ring"
              aria-label="Go back"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </Link>
          )}
          <Link href="/" className="group flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white transition-transform group-hover:scale-110">
              <span className="text-lg font-bold italic">G</span>
            </div>
            <h1 className="text-lg font-black tracking-tighter text-foreground">
              Glen<span className="text-primary">Vault</span>
            </h1>
          </Link>
          {breadcrumbs && breadcrumbs.length > 0 && (
            <>
              <div className="h-6 w-px bg-border/40" />
              <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                {breadcrumbs.map((crumb, i) => (
                  <span key={i} className="flex items-center gap-2">
                    {i > 0 && <span className="text-foreground/20">/</span>}
                    {crumb.href ? (
                      <Link
                        href={crumb.href}
                        className="text-foreground/40 hover:text-foreground transition-colors focus-ring"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-primary italic truncate max-w-[150px]">{crumb.label}</span>
                    )}
                  </span>
                ))}
              </nav>
            </>
          )}
        </div>
        <div className="flex items-center gap-4">
          <NoiseController />
          {rightContent}
        </div>
      </div>
    </header>
  );
}
