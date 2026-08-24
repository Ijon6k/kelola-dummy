"use client";

import { Navbar } from "@/components/layout/dashboard/navbar";
import { usePathname } from "next/navigation";
import { getTitle } from "@/lib/utils";

interface ContentLayoutProps {
    children: React.ReactNode;
    title?: string;
    backHref?: string;
    isDetailPage?: boolean;
    headerActions?: React.ReactNode;
}

export function ContentLayout({ 
    children, 
    title: customTitle, 
    backHref, 
    isDetailPage: customIsDetailPage,
    headerActions
}: ContentLayoutProps) {
    const pathname = usePathname();

    const isDetailPage = customIsDetailPage ?? (
        pathname.includes("/activity-log/details/") || 
        pathname.includes("/facilities/details/")
    );


    const title = customTitle || getTitle(pathname);

    return (
        <div>
            <Navbar 
                title={title} 
                isDetailPage={isDetailPage} 
                backHref={backHref} 
                headerActions={headerActions}
            />
            <div className="w-full pt-8 pb-8 px-4 sm:px-8">{children}</div>
        </div>
    );
}
