import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors",
  {
    variants: {
      tone: {
        neutral: "bg-muted text-muted-foreground",
        orange: "bg-brand-orange/12 text-brand-orange",
        amber: "bg-brand-amber/15 text-[color:hsl(28_70%_34%)]",
        green: "bg-brand-green/12 text-brand-green",
        lime: "bg-brand-lime/15 text-[color:hsl(130_55%_28%)]",
        blue: "bg-brand-blue/12 text-brand-blue",
        outline: "border border-border text-foreground",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}

export { Badge, badgeVariants };
