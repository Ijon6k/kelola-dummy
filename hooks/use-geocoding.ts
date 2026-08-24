import { useState, useEffect } from "react";

export interface Suggestion {
  place_id: string;
  display_name: string;
  lat: string;
  lon: string;
}

export function useGeocoding(initialCenter: [number, number] = [106.8272, -6.1751]) {
  const [mapCenter, setMapCenter] = useState<[number, number]>(initialCenter);
  const [locationQuery, setLocationQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    let ignore = false;
    const timeoutId = setTimeout(async () => {
      if (locationQuery.trim().length > 2 && locationQuery !== "Jakarta") {
        // Cek apakah query sama persis dengan yang sudah dipilih
        const isAlreadySelected = suggestions.some((s) => s.display_name === locationQuery);
        if (isAlreadySelected) return;

        // Cek format koordinat
        const coordRegex = /^(-?\d+(\.\d+)?)\s*,\s*(-?\d+(\.\d+)?)$/;
        const match = locationQuery.trim().match(coordRegex);
        if (match) {
          if (!ignore) {
            const lat = parseFloat(match[1]);
            const lon = parseFloat(match[3]);
            setSuggestions([
              {
                place_id: "coord-custom",
                lat: lat.toString(),
                lon: lon.toString(),
                display_name: `Gunakan Titik Koordinat: ${lat}, ${lon}`,
              },
            ]);
            setShowSuggestions(true);
          }
          return;
        }

        if (!ignore) setIsSearching(true);
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
              locationQuery
            )}&countrycodes=id&limit=5`
          );
          const data = await res.json();
          if (!ignore) {
            setSuggestions(data);
            setShowSuggestions(true);
          }
        } catch (error) {
          if (!ignore) console.error("Geocoding error:", error);
        } finally {
          if (!ignore) setIsSearching(false);
        }
      } else {
        if (!ignore) {
          setSuggestions([]);
          setShowSuggestions(false);
        }
      }
    }, 600);

    return () => {
      ignore = true;
      clearTimeout(timeoutId);
    };
  }, [locationQuery, suggestions]);

  return {
    mapCenter,
    setMapCenter,
    locationQuery,
    setLocationQuery,
    suggestions,
    setSuggestions,
    isSearching,
    showSuggestions,
    setShowSuggestions,
  };
}
