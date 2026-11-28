import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border border-teal-300/20 bg-primary text-primary-foreground shadow-[0_10px_30px_-16px_var(--teal-500)] hover:bg-teal-400 hover:shadow-[0_14px_34px_-16px_var(--teal-400)]",
        destructive: "border border-destructive-line bg-destructive-tint text-destructive shadow-sm hover:border-destructive",
        outline: "border border-line bg-paper-raised/60 text-ink shadow-sm backdrop-blur-xl hover:border-teal-400/40 hover:bg-teal-tint hover:text-teal-300",
        secondary: "border border-teal-400/15 bg-secondary text-secondary-foreground shadow-sm hover:border-teal-400/35 hover:bg-teal-tint",
        ghost: "text-ink-soft hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:text-teal-300 hover:underline",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 rounded-xl px-3.5 text-xs",
        lg: "h-12 rounded-2xl px-7",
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
