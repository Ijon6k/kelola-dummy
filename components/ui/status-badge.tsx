import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import CustomLoader from "@/components/ui/custom-loader"

const statusBadgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-[5px] text-xs font-regular w-[110px] justify-center",
  {
    variants: {
      variant: {
        progress: "bg-[#f5e6fe] text-purple-600",
        completed: "bg-[#eafce6] text-[#1c9d02]",
        cancelled: "bg-[#f9e7e7] text-[#b40f0f]",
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
      <CustomLoader size={12} />
      {label}
    </div>
  )
}
