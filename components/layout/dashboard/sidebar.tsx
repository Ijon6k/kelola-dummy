"use client";
import { Menu } from "@/components/layout/dashboard/menu";
import { SidebarToggle } from "@/components/layout/dashboard/sidebar-toggle";
import { CompanyBanner } from "@/components/layout/dashboard/company-banner";
import { useSidebar } from "@/hooks/use-sidebar";
import { useStore } from "@/hooks/use-store";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export function Sidebar() {
    const sidebar = useStore(useSidebar, (x) => x);
    if (!sidebar) return null;
    const { isOpen, toggleOpen, getOpenState, setIsHover, settings } = sidebar;
    const open = getOpenState();

    return (
        <aside
            className={cn(
                "fixed top-0 left-0 z-20 h-screen -translate-x-full lg:translate-x-0 transition-[width] ease-in-out duration-300",
                !open ? "w-[90px]" : "w-72",
                settings.disabled && "hidden",
            )}
        >
            <SidebarToggle isOpen={isOpen} setIsOpen={toggleOpen} />
            <div
                onMouseEnter={() => setIsHover(true)}
                onMouseLeave={() => setIsHover(false)}
                className="relative h-full flex flex-col border-r-2 border-[var(--neutral-5)] overflow-hidden"
            >
                {/* Header Logo */}
                <div className="px-4 w-fit mx-auto py-3 flex items-center">
                    <Link href="/dashboard" className={cn("flex items-center gap-3 w-full", !open ? "justify-center" : "justify-start")}>
                        <Image
                            src="/logo/LogoKelola2.svg"
                            alt="Logo Kelola"
                            width={22}
                            height={22}
                            className="flex-shrink-0"
                        />
                        <h1
                            className={cn(
                                "font-regular text-[25px] tracking-tight whitespace-nowrap transition-all duration-300",
                                !open ? "opacity-0 hidden" : "opacity-100 block"
                            )}
                            style={{ fontFamily: 'var(--font-archivo)' }}
                        >
                            KelolaLimbah
                        </h1>
                    </Link>
                </div>

                {/* Border below logo */}
                <div className="border-b border-[var(--neutral-5)] mx-6 mb-4" />

                {/* Company Container */}
                <CompanyBanner isOpen={open} />

                {/* Scrollable Menu Area */}
                <div className="flex-1 min-h-0 overflow-y-auto sidebar-container px-3">
                    <Menu isOpen={open} />
                </div>
            </div>
        </aside>
    );
}
