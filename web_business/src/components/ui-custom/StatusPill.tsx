import { cn } from "@/lib/utils";

type Variant = "pending" | "confirmed" | "done" | "cancelled" | "high" | "mid" | "low" | "draft";

const styles: Record<Variant, string> = {
  pending: "bg-[hsl(var(--status-pending-bg))] text-[hsl(var(--status-pending-fg))]",
  confirmed: "bg-[hsl(var(--status-confirmed-bg))] text-[hsl(var(--status-confirmed-fg))]",
  done: "bg-[hsl(var(--status-done-bg))] text-[hsl(var(--status-done-fg))]",
  cancelled: "bg-[hsl(var(--status-cancelled-bg))] text-[hsl(var(--status-cancelled-fg))]",
  high: "bg-[hsl(var(--status-high-bg))] text-[hsl(var(--status-high-fg))]",
  mid: "bg-[hsl(var(--status-mid-bg))] text-[hsl(var(--status-mid-fg))]",
  low: "bg-[hsl(var(--status-low-bg))] text-[hsl(var(--status-low-fg))]",
  draft: "bg-[hsl(var(--status-draft-bg))] text-[hsl(var(--status-draft-fg))]",
};

interface StatusPillProps {
  variant: Variant;
  children: React.ReactNode;
  dot?: boolean;
}

export const StatusPill = ({ variant, children, dot = true }: StatusPillProps) => (
  <span className={cn("pill", dot && "pill-dot", styles[variant])}>{children}</span>
);
