import Link from "next/link"
import { cn } from "@/lib/utils"

interface DetailsButtonProps {
  href: string
  label?: string
  className?: string
}

export function DetailsButton({ href, label = "Details", className }: DetailsButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-md border border-[var(--neutral-5)] bg-white px-4 py-0.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[var(--neutral-5)]/20",
        className
      )}
    >
      {label}
    </Link>
  )
}
