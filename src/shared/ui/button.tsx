import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/shared/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] text-sm font-medium cursor-pointer transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "sabq-specular bg-primary text-primary-foreground hover:bg-primary-hover",
        lime: "sabq-specular bg-lime text-deep font-semibold hover:bg-lime-bright",
        destructive: "sabq-specular bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "sabq-specular border border-border bg-card text-foreground hover:border-outline hover:bg-surface-secondary",
        secondary: "sabq-specular bg-secondary text-secondary-foreground hover:bg-deep",
        ghost: "sabq-specular hover:bg-surface-secondary hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        cream: "sabq-specular bg-cream text-deep hover:bg-lime hover:text-deep",
        "outline-light":
          "sabq-specular border border-cream/30 bg-transparent text-cream hover:bg-cream hover:text-deep hover:border-cream",
      },
      size: {
        default: "h-10 px-5 text-sm",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-7 text-sm",
        xl: "h-13 px-8 text-sm",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
