import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[var(--color-divider)] text-[var(--color-text-secondary)]",
        primary: "bg-[var(--color-primary-soft)] text-[var(--color-primary)]",
        warning: "bg-amber-50 text-amber-600",
        success: "bg-[var(--color-primary-soft)] text-[var(--color-primary)]",
        unknown: "bg-gray-100 text-[var(--color-text-tertiary)]",
        shared: "bg-blue-50 text-blue-600",
        private: "bg-gray-100 text-[var(--color-text-tertiary)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

function Badge({ className, variant, dot, children, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props}>
      {dot && (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            variant === "warning" && "bg-amber-500",
            variant === "success" && "bg-[var(--color-primary)]",
            variant === "unknown" && "bg-gray-400",
            variant === "shared" && "bg-blue-500",
            variant === "private" && "bg-gray-400",
            variant === "primary" && "bg-[var(--color-primary)]",
            variant === "default" && "bg-[var(--color-text-tertiary)]"
          )}
        />
      )}
      {children}
    </div>
  );
}

export { Badge, badgeVariants };
