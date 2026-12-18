import React from "react";
import { cn } from "@/lib/utils";

export function BentoGrid({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6 md:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  );
}

export function BentoGridItem({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "group/bento flex flex-col justify-between space-y-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md",
        className
      )}
    >
      {header}
      <div className="transition duration-200">
        {icon && <div className="mb-3">{icon}</div>}
        <div className="font-display text-2xl font-semibold text-[var(--color-text)]">
          {title}
        </div>
        <div className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
          {description}
        </div>
      </div>
    </div>
  );
}
