interface PageHeroProps {
  badge?: string;
  badgeIcon?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: string;
}

export default function PageHero({ badge, badgeIcon, title, subtitle }: PageHeroProps) {
  return (
    <div className="mb-20 animate-slide-up">
      {(badge || badgeIcon) && (
        <div className="flex items-center gap-4 mb-6">
          {badgeIcon}
          {badge && (
            <span className="rounded-xl bg-primary/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary">
              {badge}
            </span>
          )}
        </div>
      )}
      <h1 className="text-6xl font-black tracking-tighter text-foreground sm:text-8xl leading-[0.9]">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-8 text-xl text-foreground/50 max-w-2xl font-medium leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
