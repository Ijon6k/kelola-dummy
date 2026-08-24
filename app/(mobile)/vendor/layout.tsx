import "@flaticon/flaticon-uicons/css/all/all.css"
import { Metadata } from "next"
import { MobileHeader, MobileBottomNav } from "@/components/layout/mobile"

export const metadata: Metadata = {
  title: "Vendor Dashboard",
  description: "Vendor portal for Kelola Web"
}

export default function VendorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-[100dvh] bg-white max-w-2xl mx-auto relative shadow-xl overflow-hidden border-x border-[var(--neutral-5)]">
      {/* Modular Fixed Top Header */}
      <MobileHeader 
        name="Tim Operator"
        organization="PT Pituku"
      />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pt-24 pb-40">
        {children}
      </main>

      {/* Modular Fixed Bottom Navigation */}
      <MobileBottomNav 
        portalRole="vendor"
        plusHref="/vendor/scan-qr"
      />
    </div>
  )
}
