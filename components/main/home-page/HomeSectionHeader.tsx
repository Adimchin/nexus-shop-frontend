import { ArrowRight } from "lucide-react";

type HomeSectionHeaderProps = {
  title: string;
  description: string;
  eyebrow?: string;
  actionLabel?: string;
  actionHref?: string;
};

export function HomeSectionHeader({
  title,
  description,
  eyebrow,
  actionLabel,
  actionHref,
}: HomeSectionHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
      <div>
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 mb-2">
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-950">
          {title}
        </h2>
        <p className="text-sm md:text-base text-slate-600 mt-1.5 max-w-xl">
          {description}
        </p>
      </div>
      {actionLabel && actionHref && (
        <a
          href={actionHref}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-indigo-600 transition-colors duration-200 shrink-0"
        >
          {actionLabel}
          <ArrowRight size={16} />
        </a>
      )}
    </div>
  );
}
