"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface MobileQuickActionProps {
  icon: string
  title: string
  description: string
  onClick?: () => void
  iconClassName?: string
}

export const MobileQuickAction = ({
  icon,
  title,
  description,
  onClick,
  iconClassName
}: MobileQuickActionProps) => {
  return (
    <button type="button"
      onClick={onClick}
      className="flex items-start gap-4 p-4 bg-white border border-[var(--neutral-5)] rounded-md text-left active:scale-[0.98] transition-transform w-full"
    >
      <div className={cn(
        "w-12 h-12 rounded-md bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100 text-blue-600",
        iconClassName
      )}>
        <i className={cn("fi", icon, "text-xl flex items-center")}></i>
      </div>
      <div className="flex flex-col">
        <span className="text-xs font-semibold text-gray-900 mb-0.5">{title}</span>
        <span className="text-[10px] font-regular text-gray-900 leading-snug">{description}</span>
      </div>
    </button>
  )
}
