"use client";

import * as React from "react";
import { useActivityLogDetail } from "@/lib/api/queries";
import { StatusBadge } from "@/components/ui/status-badge";
import { formatDate } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { ShieldCheck, Cpu, Copy, Check, ExternalLink, X, Clock } from "lucide-react";

interface ActivityLogHeaderActionsProps {
    id: string;
    onOpenVerifyModal: () => void;
}

function truncateHash(hash: string) {
    if (!hash) return "";
    if (hash.length <= 12) return hash;
    return `${hash.slice(0, 6)}...${hash.slice(-4)}`;
}

function formatDateTime(isoString: string) {
    if (!isoString) return "";
    const date = new Date(isoString);
    return date.toLocaleString("id-ID", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

export function ActivityLogHeaderActions({ id, onOpenVerifyModal }: ActivityLogHeaderActionsProps) {
    const { data: logDetail } = useActivityLogDetail(id);

    const logStatus = logDetail?.status;
    const mappedStatus = React.useMemo(() => {
        if (!logStatus) return "progress";
        if (logStatus === "ON_PROGRESS") return "progress";
        if (logStatus === "COMPLETED") return "completed";
        if (logStatus === "CANCELLED") return "cancelled";
        return "progress";
    }, [logStatus]);

    return (
        <div className="flex items-center gap-4 w-full">
            <div className="h-6 w-[1px] bg-gray-200 mx-2 hidden sm:block"></div>
            <div className="flex items-center gap-2 text-gray-600 hidden md:flex">
                <i className="fi fi-rr-time-past flex items-center text-lg"></i>
                {logDetail ? (
                    <span className="text-sm font-medium">{formatDate(logDetail?.date)}</span>
                ) : (
                    <Skeleton className="h-4 w-24" />
                )}
            </div>
            <div className="h-6 w-[1px] bg-gray-200 mx-2"></div>
            <StatusBadge variant={mappedStatus} />

            {/* Verification Badge */}
            <div className="h-6 w-[1px] bg-gray-200 mx-2"></div>
            <button
                type="button"
                onClick={onOpenVerifyModal}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-[5px] text-xs font-medium w-[110px] justify-center bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors cursor-pointer active:scale-95 border border-transparent hover:border-gray-300"
            >
                <i className="fi fi-rr-link-alt flex items-center"></i>
                Verify
            </button>
        </div>
    );
}
