import * as React from "react"

interface SelectLogsFooterProps {
    selectedCount: number
    onClose: () => void
    onConfirm: () => void
}

export function SelectLogsFooter({ selectedCount, onClose, onConfirm }: SelectLogsFooterProps) {
    return (
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-gray-50/50">
            <span className="text-xs text-gray-500 font-medium">
                {selectedCount} activity {selectedCount === 1 ? "log" : "logs"} selected
            </span>
            <div className="flex items-center gap-3">
                <button type="button"
                    onClick={onClose}
                    className="px-4 py-2 border border-[#D9D9D9] rounded-lg text-sm font-medium text-black bg-white hover:bg-gray-100 transition-colors"
                >
                    Cancel
                </button>
                <button type="button"
                    onClick={onConfirm}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:pointer-events-none shadow-sm"
                >
                    Confirm Selection
                </button>
            </div>
        </div>
    )
}
