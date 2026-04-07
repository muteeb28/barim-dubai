import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  alt?: boolean;   // light blue-grey bg
  dark?: boolean;  // navy bg
}

export function Section({ children, className, alt, dark, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        "py-20 md:py-24",
        alt && "bg-[var(--brand-bg-alt)]",
        dark && "bg-[var(--brand-primary)] text-white",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
