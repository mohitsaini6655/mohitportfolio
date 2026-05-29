import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "glass";
};

const variants = {
  primary: "bg-ion text-void hover:bg-mint",
  ghost: "border border-white/14 bg-white/5 text-white hover:bg-white/10",
  glass: "border border-ion/30 bg-ion/10 text-white shadow-neon hover:bg-ion/20"
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded px-5 py-3 text-sm font-semibold transition disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
