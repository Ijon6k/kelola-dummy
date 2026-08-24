"use client";

import * as React from "react";
import { Copy, Check, ExternalLink, X, Clock, Link as LinkIcon, ShieldCheck } from "lucide-react";
import { useVerificationDetail } from "@/lib/api/queries";
import CustomLoader from "@/components/ui/custom-loader";

interface VerificationModalProps {
    isOpen: boolean;
    onClose: () => void;
    logId: string;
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

export function VerificationModal({ isOpen, onClose, logId }: VerificationModalProps) {
    const { data: verificationDetail, isLoading } = useVerificationDetail(logId, isOpen);
    const [copiedStageIndex, setCopiedStageIndex] = React.useState<number | null>(null);

    const handleCopyStage = (text: string, index: number) => {
        navigator.clipboard.writeText(text);
        setCopiedStageIndex(index);
        setTimeout(() => setCopiedStageIndex(null), 2000);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm">
            <div className="bg-white w-full max-w-xl max-h-[90vh] rounded-2xl overflow-hidden flex flex-col shadow-xl animate-in fade-in zoom-in duration-200">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-white">
                    <h3 className="text-lg font-bold text-gray-900">Audit Trail</h3>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1.5 rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600 cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto">
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center py-16 gap-3 text-gray-400">
                            <CustomLoader size={28} />
                            <p className="text-base font-medium">Fetching blockchain records...</p>
                        </div>
                    ) : !verificationDetail ? (
                        <div className="flex flex-col items-center justify-center py-16 text-gray-500">
                            <p className="text-base font-medium">No verification records found.</p>
                        </div>
                    ) : (
                        <div className="py-2">
                            <div className="relative border-l-2 border-gray-100 pl-8 ml-4 space-y-8">
                                {verificationDetail.stages.map((stage: any, index: number) => {
                                    const isLast = index === verificationDetail.stages.length - 1;
                                    return (
                                        <div key={index} className="relative">
                                            {/* Line connection dot */}
                                            <span className={`absolute -left-[45px] top-0.5 flex h-7 w-7 items-center justify-center rounded-full ring-4 ring-white ${isLast ? 'bg-gray-900 text-white font-semibold' : 'bg-gray-100 text-gray-600 border border-gray-200'}`}>
                                                {isLast ? <Check className="w-3.5 h-3.5 text-white" /> : <span className="text-xs font-bold">{stage.stage}</span>}
                                            </span>
                                            <div className="space-y-2">
                                                <div className="flex items-center justify-between gap-3">
                                                    <span className="text-base font-semibold text-gray-900">{stage.action}</span>
                                                </div>
                                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-gray-500 font-medium">
                                                    <div className="flex items-center gap-1.5">
                                                        <Clock className="w-4 h-4 text-gray-400" />
                                                        <span>{formatDateTime(stage.timestamp)}</span>
                                                    </div>
                                                    {stage.tx_hash && (
                                                        <>
                                                            <span className="text-gray-300 select-none">•</span>
                                                            <div className="flex items-center gap-1.5 text-xs font-mono">
                                                                <span className="text-gray-400 lowercase select-none">tx:</span>
                                                                <span className="text-gray-700 font-medium select-all">{stage.tx_hash.slice(0, 8)}...{stage.tx_hash.slice(-8)}</span>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleCopyStage(stage.tx_hash, index)}
                                                                    className="text-gray-400 hover:text-gray-700 transition-colors p-0.5 cursor-pointer"
                                                                    title="Copy transaction hash"
                                                                >
                                                                    {copiedStageIndex === index ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                                                                </button>
                                                                <a
                                                                    href={`https://stellar.expert/explorer/public/tx/${stage.tx_hash}`}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="text-gray-400 hover:text-blue-600 transition-colors p-0.5"
                                                                    title="View on Stellar Expert"
                                                                >
                                                                    <ExternalLink className="w-3.5 h-3.5" />
                                                                </a>
                                                            </div>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-5 border-t border-gray-100 bg-gray-50/50 flex justify-end">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-6 py-2.5 bg-white border border-gray-300 text-gray-700 font-semibold text-base rounded-xl hover:bg-gray-50 transition-colors cursor-pointer shadow-sm active:scale-95"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
