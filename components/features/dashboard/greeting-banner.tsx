import * as React from "react"
import { cn } from "@/lib/utils"

interface GreetingBannerProps {
  className?: string;
  children: React.ReactNode;
  illustrationPath?: string;
}

export function GreetingBanner({ 
  className,
  children,
  illustrationPath = "/banner/vendor.svg"
}: GreetingBannerProps) {
  return (
    <div
      className={cn(
        "relative w-full rounded-2xl bg-white overflow-hidden border-b-2 border-l-2 border-orange-400",
        className
      )}
    >
      {/* Background Pattern */}
      <div
        className="absolute inset-0 bg-cover bg-right md:bg-center bg-no-repeat opacity-60 pointer-events-none"
        style={{ backgroundImage: "url('/banner/bannerwasteoverview.svg')" }}
      />

      <div className="relative p-5 flex items-center justify-between z-1">
        <div className="w-full lg:w-[80%] text-xl font-normal leading-relaxed text-gray-900">
          {children}
        </div>

        {/* Custom Illustration at the far right */}
        <div className="hidden lg:block absolute right-0 bottom-0 h-[90%] w-auto pointer-events-none pr-4">
          <img
            src={illustrationPath}
            alt="Illustration"
            className="h-full w-auto object-contain object-right-bottom origin-bottom-right"
          />
        </div>
      </div>
    </div>
  )
}
