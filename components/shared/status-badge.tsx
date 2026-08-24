import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const statusBadgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium w-fit",
  {
    variants: {
      variant: {
        progress: "bg-[#F5E6FE] text-[#A855F7]",
        completed: "bg-green-100 text-green-700",
        cancelled: "bg-red-100 text-red-600",
      },
    },
    defaultVariants: {
      variant: "progress",
    },
  }
)

interface StatusBadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof statusBadgeVariants> { }

export function StatusBadge({ className, variant, ...props }: StatusBadgeProps) {
  let label = "On Progress"
  if (variant === "completed") label = "Completed"
  if (variant === "cancelled") label = "Cancelled"

  return (
    <div className={cn(statusBadgeVariants({ variant }), className)} {...props}>
      <i className=" fi-rr-spinner  text-[10px]"></i>
      {label}
    </div>
  )
}
