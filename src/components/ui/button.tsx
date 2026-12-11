import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center px-6 text-sm uppercase tracking-label transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      tone: {
        bone: "bg-bone text-ink hover:bg-bone-dim",
        ink: "bg-ink text-bone hover:bg-ink-raise",
        line: "border border-current/30 bg-transparent hover:border-current",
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
