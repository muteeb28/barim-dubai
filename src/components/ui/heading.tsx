import { cn } from "@/lib/utils";

type Level = "h1" | "h2" | "h3" | "h4";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: Level;
  children: React.ReactNode;
  light?: boolean; // white text for dark backgrounds
}

const scale: Record<Level, string> = {
  h1: "text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight",
  h2: "text-3xl md:text-4xl font-bold leading-tight tracking-tight",
  h3: "text-xl md:text-2xl font-semibold leading-snug",
  h4: "text-lg font-semibold",
};

export function Heading({ as: Tag = "h2", children, className, light, ...props }: HeadingProps) {
  return (
    <Tag
      className={cn(
        scale[Tag],
        light ? "text-white" : "text-[var(--brand-primary)]",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
