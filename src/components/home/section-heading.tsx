import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-6 border-b border-border/40 pb-3">
      <h2 className="font-display text-[15px] font-medium tracking-tight">{title}</h2>
      {children}
    </div>
  );
}

type MoreLinkProps = {
  href: string;
  children: ReactNode;
  arrow?: "right" | "out";
  className?: string;
};

export function MoreLink({ href, children, arrow = "right", className }: MoreLinkProps) {
  const Arrow = arrow === "right" ? ArrowRight : ArrowUpRight;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={cn(
        "group relative flex w-fit shrink-0 items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-150 after:absolute after:-inset-x-2 after:-inset-y-2.5 hover:text-foreground",
        className,
      )}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
      <Arrow
        aria-hidden="true"
        className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
      />
    </a>
  );
}
