"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export function CustomDatePicker({ className }: { className?: string }) {
  const [selectedYear, setSelectedYear] = React.useState("2026")
  const [isOpen, setIsOpen] = React.useState(false)

  // Close dropdown when clicking outside
  const dropdownRef = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-200 transition-colors", 
          className
        )}
      >
        <i className="fi fi-rr-calendar text-gray-500"></i>
        <span>YTD {selectedYear}</span>
        <i className="fi fi-rr-angle-small-down ml-1 text-gray-500"></i>
      </button>
      
      {isOpen && (
        <div className="absolute right-0 mt-2 w-full min-w-[140px] bg-white border border-gray-100 rounded-lg shadow-lg z-50 py-1 overflow-hidden">
          {["2026", "2025", "2024"].map((year) => (
            <button type="button"
              key={year}
              onClick={() => {
                setSelectedYear(year)
                setIsOpen(false)
              }}
              className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              YTD {year}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
