"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface MobileSectionHeaderProps {
  icon?: string
  title: string
  actionLabel?: string
  actionHref?: string
  className?: string
}

export const MobileSectionHeader = ({
  icon,
  title,
  actionLabel,
  actionHref,
  className
}: MobileSectionHeaderProps) => {
  return (
    <div className={cn("flex items-center justify-between px-1", className)}>
      <div className="flex items-center gap-2">
        {icon && <i className={cn("fi", icon, "text-sm text-gray-900 flex items-center ")}></i>}
        <h2 className="text-sm font-bold text-gray-900">{title}</h2>
      </div>
      {actionLabel && (
        <a href={actionHref} className="text-[10px] font-semibold text-blue-600 flex items-center">
          {actionLabel}
          <i className="fi fi-rr-angle-small-right text-xs ml-1 flex items-center"></i>
        </a>
      )}
    </div>
  )
}
