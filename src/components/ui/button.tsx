import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-12 items-center justify-center rounded-btn px-6 text-base font-semibold tracking-tight transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      tone: {
        bone: "bg-bronze text-ink hover:bg-gold-hot",
        ink: "bg-ink text-bone hover:bg-ink-raise",
        line: "border border-bone/40 bg-transparent text-bone hover:border-bone",
      },
    },
    defaultVariants: {
      tone: "bone",
    },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

function Button({ className, tone, asChild = false, type = "button", ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ tone }), className)}
      {...(!asChild ? { type } : {})}
      {...props}
    />
  );
}

export { Button, buttonVariants };
