"use client"

import React from "react"
import dynamic from "next/dynamic"

export interface MapMarkerData {
  id?: string | number
  latitude: number
  longitude: number
  color?: string
  bounce?: boolean
  icon?: React.ReactNode
  onClick?: () => void
}

export interface AppMapProps {
  center: [number, number]
  zoom: number
  markers?: MapMarkerData[]
  provider?: "maplibre" | "google" // Persiapan jika di masa depan ganti Google Maps
  theme?: "light" | "dark"
  className?: string
}

// Dynamically import MapLibre Provider with SSR disabled.
// Menghindari Server-Side Rendering untuk komponen grafik WebGL (mencegah memory leak).
const MapLibreProvider = dynamic(
  () => import("@/components/providers/maplibre-provider"),
  { 
    ssr: false, 
    loading: () => (
      <div className="w-full h-full min-h-[200px] bg-gray-50 flex flex-col items-center justify-center text-gray-400 rounded-md border border-gray-200">
        <div className="flex gap-1 mb-2">
            <span className="w-2 h-2 rounded-full bg-gray-300 animate-bounce"></span>
            <span className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0.1s' }}></span>
            <span className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0.2s' }}></span>
        </div>
        <span className="text-sm font-medium">Loading Map...</span>
      </div>
    )
  }
)

export function AppMap({
  center,
  zoom,
  markers = [],
  theme = "light",
  className,
}: AppMapProps) {
  return (
    <MapLibreProvider
      center={center}
      zoom={zoom}
      markers={markers}
      theme={theme}
      className={className}
    />
  )
}
