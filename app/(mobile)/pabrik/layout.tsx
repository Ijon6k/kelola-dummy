import "@flaticon/flaticon-uicons/css/all/all.css"
import { Metadata } from "next"
import { MobileHeader, MobileBottomNav } from "@/components/layout/mobile"

export const metadata: Metadata = {
  title: "Pabrik Dashboard",
  description: "Pabrik portal for Kelola Web"
}

export default function PabrikLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-[100dvh] bg-white max-w-2xl mx-auto relative shadow-xl overflow-hidden border-x border-[var(--neutral-5)]">
      {/* Universal Fixed Top Header */}
      <MobileHeader
        name="Tim Pabrik"
        organization="PT Powernet"
      />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pt-24 pb-40">
        {children}
      </main>

      {/* Universal Fixed Bottom Navigation */}
      <MobileBottomNav
        portalRole="pabrik"
        plusHref="/pabrik/pickup-form"
      />
    </div>
  )
}
