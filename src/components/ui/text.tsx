import { cn } from "@/lib/utils";

interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
  muted?: boolean;
  light?: boolean;
  size?: "sm" | "base" | "lg";
}

const sizeMap = { sm: "text-sm", base: "text-base", lg: "text-lg" };

export function Text({ children, className, muted, light, size = "base", ...props }: TextProps) {
  return (
    <p
      className={cn(
        sizeMap[size],
        "leading-relaxed",
        light ? "text-white/75" : muted ? "text-[var(--brand-muted)]" : "text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}
