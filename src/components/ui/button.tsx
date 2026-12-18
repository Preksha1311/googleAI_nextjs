import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-colors active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-[var(--primary-hover)] active:bg-[var(--primary-hover)] shadow-sm",
        secondary:
          "bg-secondary text-secondary-foreground border border-border hover:bg-accent active:bg-accent",
        outline:
          "border border-input bg-card text-foreground hover:bg-muted active:bg-accent",
        ghost:
          "bg-transparent text-foreground hover:bg-muted active:bg-accent",
        whatsapp:
          "bg-[var(--whatsapp)] text-white hover:bg-[var(--whatsapp-hover)] active:bg-[var(--whatsapp-hover)] shadow-sm",
      },
      size: {
        default: "min-h-[48px] px-6 py-3",
        sm: "min-h-[40px] px-4 py-2 text-xs",
        lg: "min-h-[52px] px-8 py-3.5 text-base",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
