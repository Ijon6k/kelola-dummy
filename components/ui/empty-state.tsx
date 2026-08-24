import * as React from "react"
import { cn } from "@/lib/utils"

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  iconWrapperClassName?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  className,
  iconWrapperClassName,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center p-8 text-center min-h-[300px]",
        className
      )}
      {...props}
    >
      {icon && (
        <div className={cn("mb-4 flex items-center justify-center", iconWrapperClassName)}>
          {icon}
        </div>
      )}
      <h3 className="text-base font-semibold text-black mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-gray-500 max-w-sm mx-auto leading-relaxed">{description}</p>
      )}
    </div>
  )
}
