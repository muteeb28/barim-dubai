import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "primary" | "accent" | "muted" | "outline";
}

const variants = {
  primary: "bg-[var(--brand-secondary)] text-white",
  accent:  "bg-[var(--brand-accent)] text-[var(--brand-primary)]",
  muted:   "bg-[var(--brand-bg-alt)] text-[var(--brand-muted)]",
  outline: "border border-[var(--brand-card-border)] text-[var(--brand-muted)] bg-transparent",
};

export function Badge({ children, className, variant = "primary", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
