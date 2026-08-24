"use client"

import React, { useState, useEffect } from "react"
import { Map, MapControls, MapMarker, MarkerContent, useMap } from "@/components/map/map"
import { AppMapProps } from "@/components/map/app-map"
import { LocateFixed } from "lucide-react"

function RecenterButton({ center }: { center: [number, number] }) {
  const { map } = useMap()
  return (
    <button
      type="button"
      onClick={() => map?.flyTo({ center, zoom: 15, duration: 1000 })}
      className="absolute bottom-40 right-2 z-10 flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 bg-white shadow-sm hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/20"
      title="Kembali ke titik pin"
    >
      <LocateFixed className="h-4 w-4 text-gray-600" />
    </button>
  )
}

export default function MapLibreProvider({
  center,
  zoom,
  markers = [],
  theme = "light",
  className = "w-full h-full",
}: Omit<AppMapProps, "provider">) {
  const [viewport, setViewport] = useState({ center, zoom, bearing: 0, pitch: 0 });

  // Update internal viewport when props change (e.g. user selects a new location)
  useEffect(() => {
    setViewport(prev => ({ ...prev, center, zoom }));
  }, [center, zoom]);

  return (
    <div className={className}>
      <Map
        viewport={viewport}
        onViewportChange={setViewport}
        theme={theme}
      >
        <MapControls position="bottom-right" showCompass={true} />
        <RecenterButton center={center} />

        {markers.map((marker, index) => (
          <MapMarker
            key={marker.id || index}
            longitude={marker.longitude}
            latitude={marker.latitude}
            onClick={marker.onClick}
          >
            <MarkerContent>
              {marker.icon ? (
                marker.icon
              ) : marker.bounce ? (
                <div className="relative">
                  <div className={`w-10 h-10 ${marker.color || 'bg-red-500'} rounded-full flex items-center justify-center shadow-lg animate-bounce cursor-pointer`}>
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 w-2 h-2 ${marker.color || 'bg-red-500'} rotate-45`}></div>
                </div>
              ) : (
                <div className="relative cursor-pointer hover:scale-110 transition-transform">
                  <div className={`w-8 h-8 ${marker.color || 'bg-blue-500'} rounded-full flex items-center justify-center shadow-md border-2 border-white`}>
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-0.5 w-1.5 h-1.5 ${marker.color || 'bg-blue-500'} rotate-45`}></div>
                </div>
              )}
            </MarkerContent>
          </MapMarker>
        ))}
      </Map>
    </div>
  )
}
