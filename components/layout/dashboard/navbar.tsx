"use client";

import { SheetMenu } from "@/components/layout/dashboard/sheet-menu";
import Link from "next/link";
import * as React from "react";

interface NavbarProps {
    title: string;
    isDetailPage?: boolean;
    backHref?: string;
    headerActions?: React.ReactNode;
}

export function Navbar({ title, isDetailPage, backHref, headerActions }: NavbarProps) {
    const defaultBackHref = "/operations/facilities"; // A default, should ideally be passed in if needed

    return (
        <header className="sticky top-0 z-10 w-full bg-background border-b border-[var(--neutral-5)] backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="mx-4 sm:mx-8 flex h-14 items-center">
                <div className="flex items-center space-x-4 lg:space-x-0 w-full">
                    <SheetMenu />
                    {isDetailPage ? (
                        <div className="flex items-center gap-4 w-full">
                            <Link
                                href={backHref || defaultBackHref}
                                className="hover:bg-gray-100 p-1.5 rounded-md transition-colors cursor-pointer"
                            >
                                <i className="fi fi-rr-angle-small-left text-2xl flex items-center"></i>
                            </Link>

                            <h1 className="font-bold text-lg whitespace-nowrap">{title}</h1>
                            {headerActions}
                        </div>
                    ) : (
                        <h1 className="font-bold">{title}</h1>
                    )}
                </div>
                <div className="flex flex-1 items-center justify-end">
                    {/*<ModeToggle />*/}
                    {/* <UserNav /> */}
                </div>
            </div>
        </header>
    );
}
