"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { X, MapPin, ChevronDown } from "lucide-react"
import { AppMap } from "@/components/map/app-map"
import { useGeocoding } from "@/hooks/use-geocoding"

interface AddFacilityModalProps {
    isOpen: boolean
    onClose: () => void
}

export function AddFacilityModal({ isOpen, onClose }: AddFacilityModalProps) {
    const [sitesPicInput, setSitesPicInput] = React.useState("")
    const [sitesPic, setSitesPic] = React.useState<string>("")
    const [sitesPicError, setSitesPicError] = React.useState(false)

    const [vendorPicInput, setVendorPicInput] = React.useState("")
    const [vendorPic, setVendorPic] = React.useState<string>("")
    const [vendorPicError, setVendorPicError] = React.useState(false)

    const [facilityType, setFacilityType] = React.useState("")
    const [isTypeOpen, setIsTypeOpen] = React.useState(false)

    const {
        mapCenter,
        setMapCenter,
        locationQuery,
        setLocationQuery,
        suggestions,
        isSearching,
        showSuggestions,
        setShowSuggestions
    } = useGeocoding([106.8272, -6.1751]);

    const facilityMarkers = React.useMemo(() => [{
        id: "facility-marker",
        latitude: mapCenter[1],
        longitude: mapCenter[0],
        icon: (
            <div className="relative flex items-center justify-center cursor-pointer hover:scale-110 transition-transform origin-bottom animate-bounce">
                <MapPin className="w-10 h-10 text-red-500 fill-red-500 drop-shadow-md" />
            </div>
        )
    }], [mapCenter])

    if (!isOpen) return null

    const validateEmail = (email: string) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return re.test(email)
    }

    const handleAddSitesPic = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && sitesPicInput.trim()) {
            e.preventDefault()
            const email = sitesPicInput.trim()
            if (validateEmail(email)) {
                setSitesPic(email)
                setSitesPicInput("")
                setSitesPicError(false)
            } else {
                setSitesPicError(true)
            }
        }
    }

    const handleAddVendorPic = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && vendorPicInput.trim()) {
            e.preventDefault()
            const email = vendorPicInput.trim()
            if (validateEmail(email)) {
                setVendorPic(email)
                setVendorPicInput("")
                setVendorPicError(false)
            } else {
                setVendorPicError(true)
            }
        }
    }

    const removeSitesPic = () => {
        setSitesPic("")
    }

    const removeVendorPic = () => {
        setVendorPic("")
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-md w-full max-w-[600px] max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h2 className="text-2xl font-semibold text-gray-900">Add Facilities</h2>
                    <button type="button"
                        aria-label="Close add facility modal"
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Facility Name */}
                    <div className="space-y-2">
                        <label htmlFor="facility-name" className="text-base font-medium text-gray-900">Facility Name</label>
                        <input
                            id="facility-name"
                            type="text"
                            placeholder="Type your facility name"
                            className="w-full px-4 py-3 border border-gray-200 rounded-md text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                        />
                    </div>

                    {/* Facility Type */}
                    <div className="space-y-2">
                        <label htmlFor="facility-type" className="text-base font-medium text-gray-900">Facility Type</label>
                        <div className="relative">
                            <button id="facility-type" type="button"
                                onClick={() => setIsTypeOpen(!isTypeOpen)}
                                className="w-full flex items-center justify-between px-4 py-3 border border-gray-200 rounded-md text-sm transition-all hover:bg-gray-50 text-left"
                            >
                                <span className={facilityType ? "text-gray-900" : "text-gray-400"}>
                                    {facilityType || "Select your facility type"}
                                </span>
                                <ChevronDown className={cn("w-4 h-4 text-gray-400 transition-transform", isTypeOpen && "rotate-180")} />
                            </button>

                            {isTypeOpen && (
                                <>
                                    <div className="fixed inset-0 z-10" onClick={() => setIsTypeOpen(false)} />
                                    <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-white border border-gray-100 rounded-md shadow-lg z-20 py-2 animate-in fade-in zoom-in-95 duration-200">
                                        {["Factory", "Office"].map((type) => (
                                            <button type="button"
                                                key={type}
                                                onClick={() => {
                                                    setFacilityType(type)
                                                    setIsTypeOpen(false)
                                                }}
                                                className="w-full px-4 py-3 text-left text-sm text-gray-900 hover:bg-gray-50 transition-colors"
                                            >
                                                {type}
                                            </button>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Vendor Name */}
                    <div className="space-y-2">
                        <label htmlFor="vendor-name" className="text-base font-medium text-gray-900">Vendor Name</label>
                        <input
                            id="vendor-name"
                            type="text"
                            placeholder="Type your vendor name"
                            className="w-full px-4 py-3 border border-gray-200 rounded-md text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                        />
                    </div>

                    {/* Facility Location */}
                    <div className="space-y-3">
                        <label htmlFor="facility-location" className="text-base font-medium text-gray-900">Facility Location</label>
                        <div className="relative w-full h-[250px] bg-gray-100 rounded-md overflow-hidden border border-gray-200 group">
                            <AppMap
                                center={mapCenter}
                                zoom={15}
                                markers={facilityMarkers}
                                className="w-full h-full"
                            />
                        </div>

                        {/* Autocomplete Input MVP */}
                        <div className="relative">
                            <input
                                id="facility-location"
                                type="text"
                                value={locationQuery}
                                onChange={(e) => setLocationQuery(e.target.value)}
                                onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)} // Delay so click registers
                                placeholder="Cari area (misal: Bekasi, Cikarang...)"
                                className="w-full px-4 py-3 border border-gray-200 rounded-md text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                            />

                            {/* Loading Indicator */}
                            {isSearching && (
                                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                                    <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                                </div>
                            )}

                            {/* Dropdown Suggestions */}
                            {showSuggestions && suggestions.length > 0 && (
                                <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-white border border-gray-100 rounded-md shadow-xl z-[100] max-h-[250px] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
                                    {suggestions.map((item) => (
                                        <button
                                            key={item.place_id}
                                            type="button"
                                            className="w-full text-left px-4 py-3 text-sm hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0 flex items-start gap-3"
                                            onClick={() => {
                                                const lat = parseFloat(item.lat)
                                                const lon = parseFloat(item.lon)
                                                setMapCenter([lon, lat])
                                                setLocationQuery(item.display_name) // Fill input with full address
                                                setShowSuggestions(false)
                                            }}
                                        >
                                            <MapPin className="w-4 h-4 mt-0.5 text-blue-500 flex-shrink-0" />
                                            <span className="text-gray-700 leading-relaxed line-clamp-2">{item.display_name}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Assign Sites PIC */}
                    <div className="space-y-2">
                        <label htmlFor="assign-sites-pic" className="text-base font-medium text-gray-900">Assign Sites PIC</label>
                        <div className={cn(
                            "min-h-[50px] p-2 border rounded-md transition-all flex flex-wrap gap-2 items-center",
                            sitesPicError ? "border-red-500 focus-within:ring-2 focus-within:ring-red-500/20 focus-within:border-red-500" : "border-gray-200 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500"
                        )}>
                            {sitesPic && (
                                <div className="flex items-center gap-2 pl-1 pr-2 py-1 bg-gray-50 border border-gray-200 rounded-full group hover:border-blue-200 transition-colors">
                                    <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-[10px] text-white font-bold uppercase">
                                        {sitesPic[0]}
                                    </div>
                                    <span className="text-xs font-medium text-gray-700">{sitesPic}</span>
                                    <button
                                        type="button"
                                        aria-label="Remove sites PIC"
                                        onClick={removeSitesPic}
                                        className="p-0.5 hover:bg-gray-200 rounded-full transition-colors"
                                    >
                                        <X className="w-3 h-3 text-gray-400 group-hover:text-gray-600" />
                                    </button>
                                </div>
                            )}
                            {!sitesPic && (
                                <input
                                    id="assign-sites-pic"
                                    type="text"
                                    value={sitesPicInput}
                                    onChange={(e) => {
                                        setSitesPicInput(e.target.value)
                                        if (sitesPicError) setSitesPicError(false)
                                    }}
                                    onKeyDown={handleAddSitesPic}
                                    placeholder="Enter Sites PIC email and press Enter"
                                    className="flex-1 min-w-[150px] outline-none text-sm px-2 py-1 placeholder:text-gray-400 bg-transparent"
                                />
                            )}
                        </div>
                        {sitesPicError && (
                            <p className="text-xs text-red-500">Please enter a valid email address.</p>
                        )}
                    </div>

                    {/* Assign Vendor PIC */}
                    <div className="space-y-2">
                        <label htmlFor="assign-vendor-pic" className="text-base font-medium text-gray-900">Assign Vendor PIC</label>
                        <div className={cn(
                            "min-h-[50px] p-2 border rounded-md transition-all flex flex-wrap gap-2 items-center",
                            vendorPicError ? "border-red-500 focus-within:ring-2 focus-within:ring-red-500/20 focus-within:border-red-500" : "border-gray-200 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500"
                        )}>
                            {vendorPic && (
                                <div className="flex items-center gap-2 pl-1 pr-2 py-1 bg-gray-50 border border-gray-200 rounded-full group hover:border-blue-200 transition-colors">
                                    <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-[10px] text-white font-bold uppercase">
                                        {vendorPic[0]}
                                    </div>
                                    <span className="text-xs font-medium text-gray-700">{vendorPic}</span>
                                    <button
                                        type="button"
                                        aria-label="Remove vendor PIC"
                                        onClick={removeVendorPic}
                                        className="p-0.5 hover:bg-gray-200 rounded-full transition-colors"
                                    >
                                        <X className="w-3 h-3 text-gray-400 group-hover:text-gray-600" />
                                    </button>
                                </div>
                            )}
                            {!vendorPic && (
                                <input
                                    id="assign-vendor-pic"
                                    type="text"
                                    value={vendorPicInput}
                                    onChange={(e) => {
                                        setVendorPicInput(e.target.value)
                                        if (vendorPicError) setVendorPicError(false)
                                    }}
                                    onKeyDown={handleAddVendorPic}
                                    placeholder="Enter Vendor PIC email and press Enter"
                                    className="flex-1 min-w-[150px] outline-none text-sm px-2 py-1 placeholder:text-gray-400 bg-transparent"
                                />
                            )}
                        </div>
                        {vendorPicError && (
                            <p className="text-xs text-red-500">Please enter a valid email address.</p>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-100">
                    <button type="button"
                        onClick={onClose}
                        className="w-full py-3 px-4 bg-primary-500 text-white rounded-md text-sm font-semibold hover:bg-primary-600 shadow-lg shadow-primary-500/10 transition-all active:scale-[0.98]"
                    >
                        Add Facility
                    </button>
                </div>
            </div>
        </div>
    )
}
