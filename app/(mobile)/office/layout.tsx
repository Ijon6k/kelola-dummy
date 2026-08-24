import "@flaticon/flaticon-uicons/css/all/all.css"
import { Metadata } from "next"
import { MobileHeader, MobileBottomNav } from "@/components/layout/mobile"

export const metadata: Metadata = {
  title: "Office Dashboard",
  description: "Office portal for Kelola Web"
}

export default function OfficeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-[100dvh] bg-white max-w-2xl mx-auto relative shadow-xl overflow-hidden border-x border-[var(--neutral-5)]">
      {/* Universal Fixed Top Header */}
      <MobileHeader
        name="Tim Office"
        organization="PT Powernet"
      />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pt-24 pb-40">
        {children}
      </main>

      {/* Universal Fixed Bottom Navigation */}
      <MobileBottomNav
        portalRole="office"
        plusHref="/office/pickup-form"
      />
    </div>
  )
}
