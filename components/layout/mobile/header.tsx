"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"

interface MobileHeaderProps {
  name: string
  organization: string
  onSettingsClick?: () => void
  type?: "home" | "detail"
  title?: string
}

export const MobileHeader = ({
  name,
  organization,
  onSettingsClick,
  type,
  title
}: MobileHeaderProps) => {
  const pathname = usePathname()
  const router = useRouter()
  
  // Auto-detect home if type not provided
  const isHome = type === "home" || pathname.endsWith("/home")

  if (!isHome) {
    let pageTitle = title || "Halaman"
    if (!title) {
      if (pathname.includes("/pic/history/") || pathname.includes("/pabrik/history/") || pathname.includes("/office/history/")) {
        pageTitle = "Hasil Limbah"
      } else if (pathname.includes("/history")) {
        pageTitle = "History"
      }
      
      if (pathname.includes("/notifications") || pathname.includes("/inbox")) pageTitle = "Notifikasi"
      if (pathname.includes("/profile")) pageTitle = "Profile"
      
      if (pathname.includes("/pickup-form") || pathname.includes("/form-penjemputan")) {
        pageTitle = "Informasi Penjemputan Limbah"
      }
      
      if (pathname.includes("/scan-qr")) pageTitle = "Scan QR Code"
      if (pathname.includes("/generate-qr")) pageTitle = "QR Code"
      
      if (pathname.includes("/info-pengelolaan")) pageTitle = "Informasi Pengelolaan Limbah"
      if (pathname.includes("/info-penimbangan")) pageTitle = "Informasi Penimbangan Limbah"
      if (pathname.includes("/info-hasil")) pageTitle = "Informasi Hasil Pengelolaan"
    }

    // Hide header for success page
    if (pathname.includes("/success")) return null

    return (
      <header className="absolute top-0 left-0 right-0 bg-white border-b border-[var(--neutral-5)] p-4 z-50">
        <div className="flex items-center justify-center relative min-h-[32px]">
          <button type="button" 
            aria-label="Go back"
            onClick={() => router.back()}
            className="absolute left-0 w-8 h-8 flex items-center justify-center active:scale-90 transition-transform"
          >
            <i className="fi fi-rr-angle-left text-lg flex items-center text-gray-900"></i>
          </button>
          <h1 className="text-lg font-bold text-gray-900">{pageTitle}</h1>
        </div>
      </header>
    )
  }

  return (
    <header className="absolute top-0 left-0 right-0 bg-white border-b border-[var(--neutral-5)] p-4 z-50">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-400">
            <i className="fi fi-rr-user text-2xl flex items-center"></i>
          </div>
          <div>
            <h1 className="text-base font-bold text-gray-900">{name}</h1>
            <p className="text-xs text-[var(--neutral-8)] font-medium">{organization}</p>
          </div>
        </div>
        <button type="button"
          onClick={onSettingsClick}
          className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-md text-[10px] font-semibold text-gray-700 active:scale-95 transition-transform"
        >
          <i className="fi fi-rr-settings-sliders text-xs flex items-center mr-1"></i>
          <span>Pengaturan</span>
        </button>
      </div>
    </header>
  )
}
