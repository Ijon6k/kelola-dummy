import { cn } from "@/lib/utils";

interface CompanyBannerProps {
    isOpen: boolean | undefined;
}

export function CompanyBanner({ isOpen }: CompanyBannerProps) {
    return (
        <div className={cn("mb-4 transition-all duration-300", !isOpen ? "px-2" : "px-6")}>
            <div
                className={cn(
                    "bg-secondary-50 p-2 rounded-lg flex items-center gap-3 transition-all duration-300",
                    !isOpen ? "justify-center" : "justify-start"
                )}
            >
                {/* Placeholder Logo */}
                <div className={cn(
                    "bg-white rounded-md flex-shrink-0 transition-all duration-300 ml-1",
                    !isOpen ? "w-10 h-10 ml-0" : "w-10 h-10"
                )} />

                {isOpen && (
                    <div className="flex flex-col truncate">
                        <span className="text-[14px] font-medium text-foreground truncate">Your Company Name</span>
                    </div>
                )}
            </div>
        </div>
    );
}
