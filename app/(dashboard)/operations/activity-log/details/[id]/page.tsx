"use client";
import * as React from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { ContentLayout } from "@/components/layout/dashboard/content-layout";
import { WasteStatusCard } from "@/components/features/dashboard/waste-status-card";
import { StatusDetail } from "@/components/ui/status-detail";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { X, Download, MapPin } from "lucide-react";
import { useActivityLogDetail } from "@/lib/api/queries";
import { AppMap } from "@/components/map/app-map";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, getOutcomeColor, downloadFile } from "@/lib/utils";
import { ActivityLogHeaderActions } from "@/components/operations/activity-log/activity-log-header-actions";
import { VerificationModal } from "@/components/operations/activity-log/verification-modal";

const FALLBACK_COORDS = { lat: -6.2, lng: 106.8 };

export default function ActivityLogDetailPage() {
    const params = useParams();
    const id = params.id as string;

    const { data: logDetail, isLoading, error } = useActivityLogDetail(id);

    const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
    const [isPhotoModalOpen, setIsPhotoModalOpen] = React.useState(false);
    const [isVerifyModalOpen, setIsVerifyModalOpen] = React.useState(false);


    if (isLoading) {
        return (
            <ContentLayout title="Activity Log" isDetailPage={true} backHref="/operations/activity-log" headerActions={<ActivityLogHeaderActions id={id} onOpenVerifyModal={() => setIsVerifyModalOpen(true)} />}>
                <div className="flex flex-col gap-6 w-full pb-8">
                    <section className="bg-white rounded-2xl border border-[var(--neutral-5)] p-6">
                        <Skeleton className="h-6 w-48 mb-4" />
                        <Skeleton className="w-full h-[350px] md:h-[450px] rounded-xl mb-6" />
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <Skeleton className="h-20 w-full rounded-xl" />
                            <Skeleton className="h-20 w-full rounded-xl" />
                            <Skeleton className="h-20 w-full rounded-xl" />
                            <Skeleton className="h-20 w-full rounded-xl" />
                        </div>
                    </section>
                </div>
            </ContentLayout>
        );
    }

    if (error || !logDetail) {
        return (
            <ContentLayout title="Activity Log" isDetailPage={true} backHref="/operations/activity-log">
                <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-[var(--neutral-5)]">
                    <p className="text-gray-500 font-medium">Activity log detail not found.</p>
                </div>
            </ContentLayout>
        );
    }

    // Dynamic mapped fields
    const mappedCategory = logDetail.category === "DOMESTIC" ? "Domestic Waste" : "Sludge Waste";
    const mappedWeight = `${logDetail.volume} ${logDetail.unit}`;
    const mappedDate = formatDate(logDetail.date);
    let locationCoords = FALLBACK_COORDS;
    if (logDetail.location) {
        locationCoords = logDetail.location;
    } else if (logDetail.gps) {
        const parts = logDetail.gps.split(',').map(n => parseFloat(n.trim()));
        if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
            locationCoords = { lat: parts[0], lng: parts[1] };
        }
    }

    // Agnostic outcomes & photos mapping
    const rawOutcomes = logDetail.outcomes || [];
    const outcomes = rawOutcomes.map((outcome, index) => ({
        ...outcome,
        color: getOutcomeColor(outcome.name, index)
    }));
    const photos = logDetail.photos || [];

    return (
        <ContentLayout 
            title="Activity Log" 
            isDetailPage={true} 
            backHref="/operations/activity-log"
            headerActions={<ActivityLogHeaderActions id={id} onOpenVerifyModal={() => setIsVerifyModalOpen(true)} />}
        >
            <div className="flex flex-col gap-6 w-full pb-8">

                {/* 2. Top Section: Live Waste Location & Log Details */}
                <section className="bg-white rounded-2xl border border-[var(--neutral-5)] p-6">
                    <h2 className="text-base font-semibold text-black mb-4">Live Waste Location & Log Details</h2>

                    {/* GPS Tracking / Map Placeholder or Status Detail */}
                    <div className="w-full h-[350px] md:h-[450px] bg-gray-100 rounded-xl mb-6 flex items-center justify-center border border-[var(--neutral-5)] overflow-hidden relative">
                        {logDetail.status === "COMPLETED" ? (
                            <StatusDetail status="completed" dateStr={mappedDate} />
                        ) : logDetail.status === "CANCELLED" ? (
                            <StatusDetail status="turn-off" />
                        ) : (
                            <AppMap
                                center={[locationCoords.lng, locationCoords.lat]}
                                zoom={14}
                                markers={[{
                                    id: "log-location",
                                    latitude: locationCoords.lat,
                                    longitude: locationCoords.lng,
                                    bounce: true,
                                    icon: (
                                        <div className="relative flex items-center justify-center cursor-pointer hover:scale-110 transition-transform origin-bottom">
                                            <MapPin className="w-10 h-10 text-red-500 fill-red-500 drop-shadow-md" />
                                        </div>
                                    )
                                }]}
                                className="w-full h-full"
                            />
                        )}
                    </div>

                    {/* Info Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <WasteStatusCard variant="waste" label="Waste Category" value={mappedCategory} />
                        <WasteStatusCard variant="weight" label="Weight" value={mappedWeight} />
                        <WasteStatusCard variant="provider" label="Provider" value={logDetail.vendor} />
                        <WasteStatusCard variant="facility" label="Facility" value={logDetail.site} />
                    </div>
                </section>

                {/* 3. Bottom Section: 2 Columns */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Kolom Kiri: Waste Outcomes */}
                    <section className="bg-white rounded-2xl border border-[var(--neutral-5)] p-6 flex flex-col h-full min-h-[400px]">
                        <h2 className="text-base font-semibold text-black mb-4">Your Waste Management Outcomes</h2>

                        {/* Info Banner / Tip */}
                        <div className="flex items-start gap-3 bg-yellow-50 rounded-xl border-l-2 border-b-2 border-l-yellow-400 border-b-yellow-400 p-4 mb-8">
                            <img
                                src="/illustration/bulb.svg"
                                alt="Tip Icon"
                                className="h-8 mt-0.5"
                            />
                            <p className="text-sm text-black leading-relaxed font-normal">
                                <span className="font-semibold">Did you know?</span> Diverting waste from landfill helps reduce greenhouse gas emissions and protects the environment.
                            </p>
                        </div>

                        {/* Pie Chart Section */}
                        {outcomes.length > 0 ? (
                            <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-4 lg:gap-8 px-4 py-4 overflow-hidden">
                                {/* Chart Area */}
                                <div className="relative w-full aspect-square max-w-[160px] lg:max-w-[180px] flex-shrink-0">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={outcomes}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius="0%"
                                                outerRadius="100%"
                                                paddingAngle={0}
                                                dataKey="value"
                                                stroke="none"
                                                onMouseEnter={(_, index) => setActiveIndex(index)}
                                                onMouseLeave={() => setActiveIndex(null)}
                                            >
                                                {outcomes.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                        </PieChart>
                                    </ResponsiveContainer>

                                    {/* Hover Label Overlay */}
                                    {activeIndex !== null && outcomes[activeIndex] && (
                                        <div className="absolute top-[10%] right-[-15%] md:right-[-30%] bg-white shadow-lg border border-gray-100 rounded-lg px-3 py-1 flex items-center justify-center z-10 transition-all">
                                            <span className="text-xs font-bold text-gray-800">
                                                {outcomes[activeIndex].name} {outcomes[activeIndex].value}%
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Legend with Arrows */}
                                <div className="flex flex-col gap-4 w-full max-w-[280px]">
                                    {outcomes.map((outcome, index) => (
                                        <div key={index} className="flex items-center gap-4 group w-full">
                                            {/* Custom Arrow Line */}
                                            <div className="hidden md:flex flex-1 items-center gap-1 min-w-[20px]">
                                                <div className="h-[1px] bg-gray-200 w-full relative">
                                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent border-l-[5px] border-l-gray-300"></div>
                                                </div>
                                            </div>

                                            {/* Legend Item */}
                                            <div className="flex items-center gap-3 min-w-[160px] lg:min-w-[180px]">
                                                <div
                                                    className="w-3 h-3 rounded-full flex-shrink-0"
                                                    style={{ backgroundColor: outcome.color }}
                                                ></div>
                                                <div className="flex justify-between items-center flex-1 gap-2">
                                                    <span className="text-sm font-normal text-black whitespace-nowrap">
                                                        {outcome.name}
                                                    </span>
                                                    <span className="text-sm font-semibold text-black">
                                                        {outcome.value}%
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="flex-1 flex items-center justify-center">
                                <p className="text-gray-500 text-sm">No outcome data available</p>
                            </div>
                        )}
                    </section>

                    {/* Kolom Kanan: Documentation Photos */}
                    <section className="bg-white rounded-2xl border border-[var(--neutral-5)] p-6 flex flex-col h-full min-h-[400px]">
                        <h2 className="text-base font-semibold text-black mb-4">Documentation Photos</h2>

                        {/* Info Banner / Tip */}
                        <div className="flex items-start gap-3 bg-yellow-50 rounded-xl border-l-2 border-b-2 border-l-yellow-400 border-b-yellow-400 p-4 mb-8">
                            <img
                                src="/illustration/peopleandtrash.svg"
                                alt="Tip Icon"
                                className="h-8 mt-0.5"
                            />
                            <p className="text-sm text-black leading-relaxed font-normal">
                                <span className="font-semibold">Photos documentation captured</span> during waste management activities to provide visual documentation of field operations.
                            </p>
                        </div>

                        {/* Photo Gallery Grid */}
                        {photos.length > 0 ? (
                            <div className="grid grid-cols-3 gap-3 mt-auto">
                                {photos.slice(0, 3).map((photo, index) => (
                                    <div
                                        key={index}
                                        className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 group cursor-pointer"
                                        onClick={index === 2 ? () => setIsPhotoModalOpen(true) : undefined}
                                    >
                                        <Image
                                            src={photo}
                                            alt={`Documentation Photo ${index + 1}`}
                                            fill
                                            quality={100}
                                            className="object-cover transition-transform group-hover:scale-105"
                                        />

                                        {/* Hover Download Overlay */}
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                                            <button type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    downloadFile(photo, `documentation-photo-${index + 1}.jpg`);
                                                }}
                                                className="p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-all transform translate-y-2 group-hover:translate-y-0"
                                            >
                                                <Download className="w-5 h-5" />
                                            </button>
                                            {index === 2 && photos.length > 3 && (
                                                <span className="text-white font-bold text-lg mt-1">+{photos.length - 3} More</span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex-1 flex items-center justify-center">
                                <p className="text-gray-500 text-sm">No photos available</p>
                            </div>
                        )}
                    </section>
                </div>
            </div>

            {/* Photo Gallery Modal */}
            {isPhotoModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm">
                    <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden flex flex-col shadow-2xl animate-in fade-in zoom-in duration-200">
                        {/* Modal Header */}
                        <div className="flex items-center justify-between p-6 border-b border-gray-100">
                            <h3 className="text-base font-semibold text-black">All Documentation Photos</h3>
                            <button type="button"
                                onClick={() => setIsPhotoModalOpen(false)}
                                className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Modal Content - Scrollable Grid */}
                        <div className="p-6 overflow-y-auto">
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                {photos.map((photo, index) => (
                                    <div key={index} className="aspect-square rounded-xl overflow-hidden bg-gray-100 border border-gray-100 relative group">
                                        <Image
                                            src={photo}
                                            alt={`Photo ${index + 1}`}
                                            fill
                                            className="object-cover transition-transform group-hover:scale-110"
                                        />

                                        {/* Hover Download Overlay */}
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <button type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    downloadFile(photo, `documentation-photo-${index + 1}.jpg`);
                                                }}
                                                className="p-3 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-all transform scale-75 group-hover:scale-100"
                                            >
                                                <Download className="w-6 h-6" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
                            <button type="button"
                                onClick={() => setIsPhotoModalOpen(false)}
                                className="px-6 py-2 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <VerificationModal
                logId={id}
                isOpen={isVerifyModalOpen}
                onClose={() => setIsVerifyModalOpen(false)}
            />
        </ContentLayout>
    );
}
