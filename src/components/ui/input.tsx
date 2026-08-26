import { cn } from "@/src/lib/utils"
import * as React from "react"


const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-xl border border-[#444748] bg-[#201f1f] px-3.5 py-2 text-sm text-[#e5e2e1] shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[#8e9192] focus-visible:outline-none focus-visible:border-[#c9c6c5] focus-visible:ring-1 focus-visible:ring-[#c9c6c5] disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
